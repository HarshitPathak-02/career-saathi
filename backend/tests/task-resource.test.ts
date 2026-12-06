import test from "node:test";
import assert from "node:assert/strict";
import { getDocumentProxy } from "unpdf";
import { taskResourceService } from "../src/modules/daily-task/task-resource.service.js";
import { buildBlankSinglePagePdfBuffer } from "../src/modules/daily-task/demo-pdf.util.js";
import { DailyTaskType, TaskResourceType } from "../src/modules/daily-task/daily-task.enums.js";
import type { DailyTaskOutput } from "../src/modules/daily-task/daily-task.types.js";

test("enrichTasksWithResources attaches playable YouTube, docs, GeeksforGeeks, and demo PDF resources", () => {
  const tasks: DailyTaskOutput[] = [
    {
      dayNumber: 1,
      type: DailyTaskType.STUDY,
      title: "JavaScript Core Fundamentals",
      description: "Variables, Data Types, and Operators; Conditional Statements and Loops; Functions.",
      topics: [
        "Variables, Data Types, and Operators",
        "Conditional Statements and Loops",
        "Functions and Function Expressions",
      ],
      estimatedMinutes: 60,
      roadmapItemIds: ["650000000000000000000001"],
      revisionSkillIds: [],
    },
  ];

  const enriched = taskResourceService.enrichTasksWithResources(tasks);

  assert.equal(enriched.length, 1);
  const resources = enriched[0].resources ?? [];
  assert.equal(resources.length, 4);
  assert.ok(resources.some((r) => r.type === TaskResourceType.VIDEO && r.url.includes("youtube.com/watch?v=")));
  assert.ok(resources.some((r) => r.type === TaskResourceType.DOCUMENTATION && r.url.includes("developer.mozilla.org")));
  assert.ok(resources.some((r) => r.type === TaskResourceType.PDF && r.url.startsWith("/daily-tasks/resources/demo.pdf")));
  assert.ok(resources.some((r) => r.type === TaskResourceType.ARTICLE && r.url.includes("geeksforgeeks.org")));
});

test("resolveTaskResources upgrades legacy careersaathi.in placeholder URLs to working links", () => {
  const upgraded = taskResourceService.resolveTaskResources({
    dayNumber: 1,
    title: "Variables, Data Types, and Operators",
    resources: [
      {
        title: "CareerSaathi Quick Notes",
        url: "https://careersaathi.in/resources/notes/variables.pdf",
        type: TaskResourceType.PDF,
        provider: "CareerSaathi Academic Team",
        isCareerSaathiOfficial: true,
      },
      {
        title: "Partner Coaching",
        url: "https://careersaathi.in/partner-coaching",
        type: TaskResourceType.COURSE,
        provider: "CareerSaathi Verified Partner",
        isPartner: true,
      },
    ],
  });

  assert.equal(upgraded.length, 2);
  assert.ok(upgraded[0].url.startsWith("/daily-tasks/resources/demo.pdf"));
  assert.ok(upgraded[1].url.includes("geeksforgeeks.org"));
});

test("enrichTasksWithResources preserves existing task resources", () => {
  const existingResource = {
    title: "Custom Guide",
    url: "https://example.com/guide",
    type: TaskResourceType.ARTICLE,
    provider: "Custom",
  };

  const tasks: DailyTaskOutput[] = [
    {
      dayNumber: 2,
      type: DailyTaskType.STUDY,
      title: "Node.js Streams",
      description: "Read and write streams.",
      topics: ["Streams"],
      estimatedMinutes: 45,
      roadmapItemIds: ["650000000000000000000002"],
      revisionSkillIds: [],
      resources: [existingResource],
    },
  ];

  const enriched = taskResourceService.enrichTasksWithResources(tasks);
  assert.deepEqual(enriched[0].resources, [existingResource]);
});

test("getWeeklyReviewResources returns official weekly synthesis resources", () => {
  const resources = taskResourceService.getWeeklyReviewResources();
  assert.equal(resources.length, 3);
  assert.ok(resources.some((r) => r.type === TaskResourceType.PDF && r.url.startsWith("/daily-tasks/resources/demo.pdf")));
  assert.ok(resources.every((r) => Boolean(r.title && r.url && r.type)));
});

test("buildBlankSinglePagePdfBuffer creates a valid 1-page blank PDF", async () => {
  const pdfBuffer = buildBlankSinglePagePdfBuffer();
  const raw = pdfBuffer.toString("ascii");

  assert.ok(raw.startsWith("%PDF-1.4"));
  assert.ok(raw.includes("%%EOF"));

  const doc = await getDocumentProxy(new Uint8Array(pdfBuffer));
  assert.equal(doc.numPages, 1);
});
