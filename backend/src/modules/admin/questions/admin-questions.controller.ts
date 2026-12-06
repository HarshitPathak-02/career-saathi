import { Request, Response } from "express";
import { Types } from "mongoose";
import { asyncHandler } from "../../../core/middleware/async-handler.js";
import { successResponse } from "../../../core/responses/successResponse.js";
import { AppError } from "../../../core/errors/app-error.js";
import { HTTP_STATUS } from "../../../core/constants/http-status.constants.js";
import { QuestionModel } from "../../assessment/question.model.js";
import { buildQuestionContentHash } from "../../assessment/question.validator.js";
import {
  QuestionDifficulty,
  QuestionSource,
  QuestionStatus,
  QuestionType,
} from "../../assessment/assessment-engine.enums.js";
import { SkillCatalogModel } from "../../../master-data/skill-catalog/skill-catalog.schema.js";
import { SkillTopicModel } from "../../../master-data/skill-topic/skill-topic.schema.js";
import {
  ParsedPdfQuestion,
  questionPdfParserService,
} from "./question-pdf-parser.service.js";

interface BulkQuestionInput {
  stem: string;
  options: Array<{ key: string; text: string }>;
  correctOptionKeys: string[];
  explanation?: string;
  difficulty?: string;
  topicId?: string;
  estimatedTimeSeconds?: number;
}

class AdminQuestionsController {
  getQuestions = asyncHandler(async (req: Request, res: Response) => {
    const skillCatalogId = req.query.skillCatalogId as string | undefined;
    const status = req.query.status as string | undefined;
    const difficulty = req.query.difficulty as string | undefined;
    const search = req.query.search as string | undefined;
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 25));

    const query: Record<string, unknown> = { isDeleted: false };
    if (skillCatalogId && Types.ObjectId.isValid(skillCatalogId)) {
      query.skillCatalogId = new Types.ObjectId(skillCatalogId);
    }
    if (status) query.status = status;
    if (difficulty) query.difficulty = difficulty;
    if (search && search.trim()) {
      query.stem = { $regex: search.trim(), $options: "i" };
    }

    const [items, total] = await Promise.all([
      QuestionModel.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      QuestionModel.countDocuments(query),
    ]);

    return successResponse({
      res,
      message: "Question bank retrieved.",
      data: {
        items: items.map((q) => ({
          id: q._id.toString(),
          skillCatalogId: q.skillCatalogId.toString(),
          topicId: q.topicId.toString(),
          stem: q.stem,
          type: q.type,
          difficulty: q.difficulty,
          options: q.options,
          correctOptionKeys: q.correctOptionKeys,
          explanation: q.explanation,
          status: q.status,
          source: q.source,
          usageCount: q.usageCount,
          createdAt: q.createdAt,
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  });

  extractPdfQuestions = asyncHandler(async (req: Request, res: Response) => {
    if (!req.file?.buffer) {
      throw new AppError(HTTP_STATUS.BAD_REQUEST, "Please upload a PDF file under the 'file' field.");
    }

    const useAiFallback =
      req.body?.useAiFallback === true || req.body?.useAiFallback === "true";
    const autoSave = req.body?.autoSave === true || req.body?.autoSave === "true";
    const skillCatalogId = req.body?.skillCatalogId as string | undefined;
    const topicId = req.body?.topicId as string | undefined;

    let subjectHint: string | undefined;
    if (skillCatalogId && Types.ObjectId.isValid(skillCatalogId)) {
      const skill = await SkillCatalogModel.findById(skillCatalogId).select("name").lean();
      subjectHint = skill?.name;
    }

    const extraction = await questionPdfParserService.extractFromPdfBuffer(req.file.buffer, {
      useAiFallback,
      subjectHint,
    });

    let importSummary: {
      insertedCount: number;
      skippedDuplicateCount: number;
    } | null = null;

    if (autoSave && skillCatalogId && extraction.questions.length > 0) {
      importSummary = await this.saveBulkQuestions(
        skillCatalogId,
        extraction.questions,
        topicId
      );
    }

    return successResponse({
      res,
      statusCode: autoSave ? HTTP_STATUS.CREATED : HTTP_STATUS.OK,
      message: `Extracted ${extraction.questions.length} question(s) from PDF.`,
      data: {
        ...extraction,
        importSummary,
      },
    });
  });

  bulkImportQuestions = asyncHandler(async (req: Request, res: Response) => {
    const { skillCatalogId, topicId, questions } = req.body as {
      skillCatalogId?: string;
      topicId?: string;
      questions?: BulkQuestionInput[];
    };

    if (!skillCatalogId || !Types.ObjectId.isValid(skillCatalogId)) {
      throw new AppError(HTTP_STATUS.BAD_REQUEST, "Valid skillCatalogId is required.");
    }

    if (!Array.isArray(questions) || questions.length === 0) {
      throw new AppError(HTTP_STATUS.BAD_REQUEST, "questions array must contain at least one item.");
    }

    const summary = await this.saveBulkQuestions(skillCatalogId, questions, topicId);

    return successResponse({
      res,
      statusCode: HTTP_STATUS.CREATED,
      message: `Imported ${summary.insertedCount} new question(s) into question bank.`,
      data: summary,
    });
  });

  deleteQuestion = asyncHandler(async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const updated = await QuestionModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { $set: { isDeleted: true, status: QuestionStatus.RETIRED } },
      { new: true }
    );

    if (!updated) {
      throw new AppError(HTTP_STATUS.NOT_FOUND, "Question not found.");
    }

    return successResponse({
      res,
      message: "Question removed from active bank.",
      data: { id: updated._id.toString() },
    });
  });

  private async saveBulkQuestions(
    skillCatalogIdStr: string,
    questions: Array<BulkQuestionInput | ParsedPdfQuestion>,
    defaultTopicIdStr?: string
  ): Promise<{ insertedCount: number; skippedDuplicateCount: number }> {
    const skillObjectId = new Types.ObjectId(skillCatalogIdStr);
    const skill = await SkillCatalogModel.findById(skillObjectId).lean();
    if (!skill) {
      throw new AppError(HTTP_STATUS.NOT_FOUND, "Skill catalog entry not found.");
    }

    let fallbackTopicId: Types.ObjectId;
    if (defaultTopicIdStr && Types.ObjectId.isValid(defaultTopicIdStr)) {
      fallbackTopicId = new Types.ObjectId(defaultTopicIdStr);
    } else {
      const firstTopic = await SkillTopicModel.findOne({ skillCatalogId: skillObjectId })
        .sort({ displayOrder: 1 })
        .lean();
      fallbackTopicId = firstTopic ? firstTopic._id : new Types.ObjectId();
    }

    let insertedCount = 0;
    let skippedDuplicateCount = 0;

    for (const item of questions) {
      const stem = item.stem?.trim();
      if (!stem || !Array.isArray(item.options) || item.options.length < 2) {
        continue;
      }

      const difficultyRaw = (item.difficulty || "MEDIUM").toUpperCase();
      const difficulty = Object.values(QuestionDifficulty).includes(
        difficultyRaw as QuestionDifficulty
      )
        ? (difficultyRaw as QuestionDifficulty)
        : QuestionDifficulty.MEDIUM;

      const content = {
        stem,
        type: QuestionType.SINGLE_CHOICE,
        options: item.options.map((opt) => ({
          key: opt.key.trim().toUpperCase(),
          text: opt.text.trim(),
        })),
        correctOptionKeys:
          Array.isArray(item.correctOptionKeys) && item.correctOptionKeys.length > 0
            ? item.correctOptionKeys.map((k) => k.trim().toUpperCase())
            : ["A"],
        explanation: (item.explanation || "").trim(),
        estimatedTimeSeconds:
          "estimatedTimeSeconds" in item && typeof item.estimatedTimeSeconds === "number"
            ? item.estimatedTimeSeconds
            : 60,
      };

      const contentHash = buildQuestionContentHash(content);
      const existing = await QuestionModel.findOne({ contentHash }).lean();
      if (existing) {
        skippedDuplicateCount++;
        continue;
      }

      const itemTopicId =
        "topicId" in item && item.topicId && Types.ObjectId.isValid(item.topicId)
          ? new Types.ObjectId(item.topicId)
          : fallbackTopicId;

      await QuestionModel.create({
        skillCatalogId: skillObjectId,
        topicId: itemTopicId,
        type: content.type,
        difficulty,
        stem: content.stem,
        options: content.options,
        correctOptionKeys: content.correctOptionKeys,
        explanation: content.explanation,
        estimatedTimeSeconds: content.estimatedTimeSeconds,
        status: QuestionStatus.ADMIN_APPROVED,
        source: QuestionSource.IMPORTED,
        version: 1,
        contentHash,
        generatedBy: {
          provider: "admin-pdf-import",
          model: "admin-curated-import",
          promptVersion: "v1",
        },
      });
      insertedCount++;
    }

    return { insertedCount, skippedDuplicateCount };
  }
}

export const adminQuestionsController = new AdminQuestionsController();
