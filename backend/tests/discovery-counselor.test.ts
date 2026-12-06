import test from "node:test";
import assert from "node:assert/strict";
import { DISCOVERY_MIN_ANSWERS } from "../src/modules/discovery/discovery.constants.js";
import { aiValidator } from "../src/shared/ai/ai.validator.js";

test("discovery minimum threshold requires at least two exchanges before generating matches", () => {
  assert.ok(DISCOVERY_MIN_ANSWERS >= 2);
});

test("validateDiscoveryCounselorResponse accepts adaptive follow-ups without coveredTopics", () => {
  const result = aiValidator.validateDiscoveryCounselorResponse({
    message:
      "When you say you lean toward tech, what excites you more—building backend APIs, working with data and AI, or crafting user interfaces?",
    isReadyForRecommendations: false,
    suggestedReplies: [
      "Building backend APIs",
      "Data & AI systems",
      "Still weighing options",
    ],
  });

  assert.equal(result.isReadyForRecommendations, false);
  assert.deepEqual(result.coveredTopics, []);
  assert.equal(result.suggestedReplies?.length, 3);
});
