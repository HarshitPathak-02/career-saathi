import { extractText as extractPdfText, getDocumentProxy } from "unpdf";
import { AppError } from "../../../core/errors/app-error.js";
import { HTTP_STATUS } from "../../../core/constants/http-status.constants.js";
import { aiService } from "../../../shared/ai/ai.service.js";
import { aiParser } from "../../../shared/ai/ai.parser.js";
import { AIProvider } from "../../../shared/ai/ai.enums.js";
import logger from "../../../config/logger.js";

export interface ParsedPdfQuestion {
  stem: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; text: string }>;
  correctOptionKeys: string[];
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
}

export interface PdfQuestionExtractionResult {
  pageCount: number;
  extractedTextLength: number;
  extractionMode: "DETERMINISTIC" | "AI_STRUCTURED" | "NONE";
  questions: ParsedPdfQuestion[];
}

function normalizeExtractedText(value: string): string {
  return value
    .replaceAll("\u0000", " ")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t\f\v]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Deterministically parses standard MCQ question-paper blocks from extracted PDF text.
 * Supports formats like:
 *   Q1. Question stem...
 *   (A) Option 1  (B) Option 2  (C) Option 3  (D) Option 4
 *   Answer: A
 *   Explanation: ...
 */
export function extractMcqQuestionsFromText(rawText: string): ParsedPdfQuestion[] {
  const text = normalizeExtractedText(rawText);
  if (!text) return [];

  // Split into candidate blocks starting with Q1., Q.1, 1., 1) at line boundaries
  const blocks = text
    .split(/(?:^|\n)(?=(?:Q\.?\s*\d+[.):]|\d{1,3}[.)])\s+)/g)
    .map((b) => b.trim())
    .filter((b) => b.length > 20);

  const parsedQuestions: ParsedPdfQuestion[] = [];

  for (const block of blocks) {
    // Strip leading question number
    const withoutNum = block.replace(/^(?:Q\.?\s*\d+[.):]|\d{1,3}[.)])\s+/, "").trim();

    // Locate options A, B, C, D (supports "(A)", "(a)", "A)", "A.")
    const optionPattern =
      /(?:^|\s|\n)(?:\(([A-Da-d])\)|([A-Da-d])[.)])\s+([\s\S]*?)(?=(?:\s|\n)(?:\([A-Da-d]\)|[A-Da-d][.)])\s+|(?:\n|^)\s*(?:Ans(?:wer)?|Correct(?:\s+Answer)?|Solution|Explanation)\s*[:-]|$)/g;

    const optionMatches: Array<{ key: "A" | "B" | "C" | "D"; text: string; index: number }> = [];
    let match: RegExpExecArray | null;
    while ((match = optionPattern.exec(withoutNum)) !== null) {
      const key = (match[1] || match[2]).toUpperCase() as "A" | "B" | "C" | "D";
      const optText = match[3].replace(/\s+/g, " ").trim();
      if (optText.length > 0 && !optionMatches.some((o) => o.key === key)) {
        optionMatches.push({ key, text: optText, index: match.index });
      }
    }

    if (optionMatches.length !== 4) {
      continue;
    }

    const firstOptIndex = optionMatches[0].index;
    const stem = withoutNum.slice(0, firstOptIndex).replace(/\s+/g, " ").trim();
    if (stem.length < 10) {
      continue;
    }

    const orderedKeys: Array<"A" | "B" | "C" | "D"> = ["A", "B", "C", "D"];
    const options = orderedKeys
      .map((k) => optionMatches.find((o) => o.key === k))
      .filter((o): o is { key: "A" | "B" | "C" | "D"; text: string; index: number } => Boolean(o))
      .map(({ key, text: optText }) => ({ key, text: optText }));

    if (options.length !== 4) {
      continue;
    }

    const answerMatch = withoutNum.match(
      /(?:Ans(?:wer)?|Correct(?:\s+Answer)?)\s*[:-]\s*\(?([A-Da-d])\)?/i
    );
    const correctKey = answerMatch ? answerMatch[1].toUpperCase() : "A";

    const explanationMatch = withoutNum.match(
      /(?:Explanation|Solution)\s*[:-]\s*([\s\S]+)$/i
    );
    const explanation = explanationMatch
      ? explanationMatch[1].replace(/\s+/g, " ").trim()
      : "";

    parsedQuestions.push({
      stem,
      options,
      correctOptionKeys: [correctKey],
      explanation,
      difficulty: "MEDIUM",
    });
  }

  return parsedQuestions;
}

class QuestionPdfParserService {
  async extractFromPdfBuffer(
    buffer: Buffer,
    options?: { useAiFallback?: boolean; subjectHint?: string }
  ): Promise<PdfQuestionExtractionResult> {
    if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
      throw new AppError(HTTP_STATUS.UNPROCESSABLE_ENTITY, "Uploaded file is not a valid PDF.");
    }

    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const pageCount = pdf.numPages;

    if (pageCount > 50) {
      throw new AppError(
        HTTP_STATUS.UNPROCESSABLE_ENTITY,
        "PDF exceeds the 50-page limit for single-batch import."
      );
    }

    const { text } = await extractPdfText(pdf, { mergePages: true });
    const normalized = normalizeExtractedText(text || "");

    if (normalized.length < 30) {
      throw new AppError(
        HTTP_STATUS.UNPROCESSABLE_ENTITY,
        "No readable text was found in this PDF. Scanned image-only PDFs are not supported without OCR."
      );
    }

    const deterministicQuestions = extractMcqQuestionsFromText(normalized);
    if (deterministicQuestions.length > 0) {
      return {
        pageCount,
        extractedTextLength: normalized.length,
        extractionMode: "DETERMINISTIC",
        questions: deterministicQuestions,
      };
    }

    if (options?.useAiFallback) {
      try {
        const chunk = normalized.slice(0, 18000);
        const prompt = `
Extract multiple-choice questions (MCQs) from the following exam/practice PDF text${
          options.subjectHint ? ` for subject "${options.subjectHint}"` : ""
        }.

PDF Text:
${chunk}

Rules:
- Extract only genuine MCQs present in the text.
- Each question must have exactly 4 options labeled A, B, C, D.
- Include correctOptionKeys (e.g., ["A"]) and a brief explanation if available (or "" if missing).
- Classify difficulty as EASY, MEDIUM, or HARD.

Return JSON only:
{"questions":[{"stem":"...","options":[{"key":"A","text":"..."},{"key":"B","text":"..."},{"key":"C","text":"..."},{"key":"D","text":"..."}],"correctOptionKeys":["A"],"explanation":"...","difficulty":"MEDIUM"}]}
`.trim();

        const aiResponse = await aiService.generate({
          prompt,
          systemInstruction: "You extract structured MCQ items from exam PDF text. Return JSON only.",
          temperature: 0.1,
          maxOutputTokens: 3000,
          provider: AIProvider.GROQ,
          feature: "ADMIN_PDF_QUESTION_EXTRACTION",
        });

        const parsed = aiParser.parse<{ questions?: ParsedPdfQuestion[] }>(aiResponse.text);
        const validQuestions = (parsed.questions || []).filter(
          (q) =>
            typeof q.stem === "string" &&
            q.stem.trim().length >= 10 &&
            Array.isArray(q.options) &&
            q.options.length === 4 &&
            Array.isArray(q.correctOptionKeys) &&
            q.correctOptionKeys.length >= 1
        );

        if (validQuestions.length > 0) {
          return {
            pageCount,
            extractedTextLength: normalized.length,
            extractionMode: "AI_STRUCTURED",
            questions: validQuestions,
          };
        }
      } catch (err) {
        logger.warn({ err }, "AI-assisted PDF question extraction failed");
      }
    }

    return {
      pageCount,
      extractedTextLength: normalized.length,
      extractionMode: "NONE",
      questions: [],
    };
  }
}

export const questionPdfParserService = new QuestionPdfParserService();
