import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CAREER_ROLE_SEED } from "../src/master-data/career-role/career-role.seed.js";
import { SKILL_CATALOG_SEED } from "../src/master-data/skill-catalog/skill-catalog.seed.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const templatesRoot = path.resolve(__dirname, "../src/master-data/templates");

test("every seeded career role has a valid master roadmap template JSON", () => {
  const roadmapsDir = path.join(templatesRoot, "roadmaps");
  const skillSlugs = new Set(SKILL_CATALOG_SEED.map((s) => s.slug));

  for (const role of CAREER_ROLE_SEED) {
    const templatePath = path.join(roadmapsDir, `${role.slug}.json`);
    assert.ok(fs.existsSync(templatePath), `Missing roadmap template for role '${role.slug}'`);

    const parsed = JSON.parse(fs.readFileSync(templatePath, "utf-8")) as {
      roleSlug: string;
      title: string;
      roadmapItems: Array<{
        order: number;
        type: string;
        skillSlug?: string;
        title: string;
        description: string;
        estimatedHours: number;
      }>;
    };

    assert.equal(parsed.roleSlug, role.slug);
    assert.ok(parsed.title.length > 0);
    assert.ok(Array.isArray(parsed.roadmapItems) && parsed.roadmapItems.length >= 6);

    parsed.roadmapItems.forEach((item, index) => {
      assert.equal(item.order, index + 1);
      assert.ok(item.type === "TOPIC" || item.type === "PROJECT");
      assert.ok(item.title.length > 0 && item.description.length > 0);
      assert.ok(item.estimatedHours > 0);
      if (item.skillSlug) {
        assert.ok(
          skillSlugs.has(item.skillSlug),
          `Unknown skillSlug '${item.skillSlug}' in roadmap '${role.slug}'`
        );
      }
    });
  }
});

test("all curated question bank JSON files are well-formed and reference valid skills", () => {
  const questionsDir = path.join(templatesRoot, "questions");
  const files = fs.readdirSync(questionsDir).filter((f) => f.endsWith(".json"));
  const skillSlugs = new Set(SKILL_CATALOG_SEED.map((s) => s.slug));

  assert.ok(files.length >= 5, "Expected curated question banks across multiple core skills");

  for (const file of files) {
    const parsed = JSON.parse(fs.readFileSync(path.join(questionsDir, file), "utf-8")) as {
      skillSlug: string;
      questions: Array<{
        topicSlug: string;
        difficulty: string;
        stem: string;
        options: Array<{ key: string; text: string }>;
        correctOptionKeys: string[];
        explanation: string;
      }>;
    };

    assert.ok(skillSlugs.has(parsed.skillSlug), `Unknown skillSlug '${parsed.skillSlug}' in ${file}`);
    assert.ok(Array.isArray(parsed.questions) && parsed.questions.length >= 3, `${file} has too few questions`);

    for (const q of parsed.questions) {
      assert.ok(q.stem.length > 10);
      assert.ok(["EASY", "MEDIUM", "HARD"].includes(q.difficulty));
      assert.equal(q.options.length, 4);
      const keys = new Set(q.options.map((o) => o.key));
      assert.equal(keys.size, 4);
      assert.ok(q.correctOptionKeys.length >= 1);
      for (const correctKey of q.correctOptionKeys) {
        assert.ok(keys.has(correctKey), `Invalid correctOptionKey '${correctKey}' in ${file}`);
      }
      assert.ok(q.explanation.length > 0);
    }
  }
});
