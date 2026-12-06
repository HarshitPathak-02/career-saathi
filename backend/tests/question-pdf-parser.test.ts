import test from "node:test";
import assert from "node:assert/strict";
import { extractMcqQuestionsFromText } from "../src/modules/admin/questions/question-pdf-parser.service.js";
import { aiValidator } from "../src/shared/ai/ai.validator.js";

test("extractMcqQuestionsFromText parses standard UPSC/SSC style MCQs with answers and explanations", () => {
  const sampleText = `
Q1. Which Article of the Indian Constitution abolishes Untouchability?
(A) Article 17
(B) Article 19
(C) Article 21
(D) Article 25
Answer: A
Explanation: Article 17 abolishes untouchability and forbids its practice in any form.

2. Which planet is known as the Red Planet in our solar system?
A) Mars
B) Venus
C) Jupiter
D) Saturn
Ans: A
`;

  const questions = extractMcqQuestionsFromText(sampleText);

  assert.equal(questions.length, 2);

  assert.equal(
    questions[0].stem,
    "Which Article of the Indian Constitution abolishes Untouchability?"
  );
  assert.deepEqual(questions[0].correctOptionKeys, ["A"]);
  assert.equal(questions[0].options.length, 4);
  assert.match(questions[0].explanation, /Article 17/);

  assert.equal(
    questions[1].stem,
    "Which planet is known as the Red Planet in our solar system?"
  );
  assert.deepEqual(questions[1].correctOptionKeys, ["A"]);
  assert.equal(questions[1].options[0].text, "Mars");
});

test("validateDiscoveryCounselorResponse validates adaptive message and caps suggestedReplies", () => {
  const result = aiValidator.validateDiscoveryCounselorResponse({
    message: "Since you enjoy analytical problem solving, do you prefer software engineering or structured exams like SSC/UPSC?",
    isReadyForRecommendations: false,
    coveredTopics: ["interests", "goals"],
    suggestedReplies: [
      "I prefer software engineering",
      "I am aiming for UPSC / CDS",
      "Not sure, compare both for me",
      "I prefer software engineering",
      "I want high stability",
      "Extra fifth item should be trimmed",
    ],
  });

  assert.equal(result.isReadyForRecommendations, false);
  assert.deepEqual(result.coveredTopics, ["interests", "goals"]);
  assert.equal(result.suggestedReplies?.length, 4);
});
