import test from "node:test";
import assert from "node:assert/strict";
import { Types } from "mongoose";
import { AlgorithmicDailyTaskService } from "../src/modules/daily-task/algorithmic-daily-task.service.js";
import type { RoadmapItemDocument } from "../src/modules/roadmap/roadmap-item.model.js";

function makeRoadmapItem(id: string, title: string, description = ""): RoadmapItemDocument {
  return {
    _id: new Types.ObjectId(id),
    title,
    description,
  } as unknown as RoadmapItemDocument;
}

test("planSixDaySchedule generates 6 non-empty days covering all roadmap items and revision skills", () => {
  const service = new AlgorithmicDailyTaskService();

  const roadmapItems = [
    makeRoadmapItem("650000000000000000000001", "JavaScript Closures", "Deep dive into lexical scope."),
    makeRoadmapItem("650000000000000000000002", "Async/Await & Promises", "Handle async control flow cleanly."),
    makeRoadmapItem("650000000000000000000003", "Express Middleware", "Build composable middleware chains."),
  ];

  const revisionPlans = [
    {
      skillCatalogId: new Types.ObjectId("650000000000000000000101"),
      skillName: "REST API",
      reason: "Review status codes",
    },
  ];

  const tasks = service.planSixDaySchedule({
    roadmapItems,
    revisionPlans,
    dailyStudyHours: 2,
  });

  assert.equal(tasks.length, 6);

  const coveredRoadmapIds = new Set<string>();
  const coveredRevisionIds = new Set<string>();

  tasks.forEach((task, idx) => {
    assert.equal(task.dayNumber, idx + 1);
    assert.equal(task.topics.length, 3);
    assert.equal(task.estimatedMinutes, 120);
    assert.ok(task.title.length > 0);
    assert.ok(task.description.length > 0);
    assert.ok(task.roadmapItemIds.length + task.revisionSkillIds.length > 0);

    task.roadmapItemIds.forEach((id) => coveredRoadmapIds.add(id));
    task.revisionSkillIds.forEach((id) => coveredRevisionIds.add(id));
  });

  for (const item of roadmapItems) {
    assert.ok(coveredRoadmapIds.has(item._id.toString()), `Missing roadmap item ${item.title}`);
  }
  for (const rev of revisionPlans) {
    assert.ok(coveredRevisionIds.has(rev.skillCatalogId.toString()), `Missing revision skill ${rev.skillName}`);
  }
});

test("planSixDaySchedule distributes more than 6 roadmap items across all 6 days", () => {
  const service = new AlgorithmicDailyTaskService();

  const roadmapItems = Array.from({ length: 8 }, (_, idx) =>
    makeRoadmapItem(`65000000000000000000001${idx}`, `Topic ${idx + 1}`)
  );

  const tasks = service.planSixDaySchedule({
    roadmapItems,
    revisionPlans: [],
    dailyStudyHours: 0.25,
  });

  assert.equal(tasks.length, 6);
  const coveredRoadmapIds = new Set(tasks.flatMap((t) => t.roadmapItemIds));
  assert.equal(coveredRoadmapIds.size, 8);
  for (const task of tasks) {
    assert.equal(task.estimatedMinutes, 30);
  }
});
