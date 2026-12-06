import { Types } from "mongoose";

import { RoadmapItemType } from "../../modules/roadmap/roadmap.enums.js";
import {
    RoadmapGenerationOutput,
    RoadmapItemOutput,
} from "../../modules/roadmap/roadmap.types.js";
import { DailyTaskGenerationOutput, DailyTaskOutput } from "../../modules/daily-task/daily-task.types.js";
import { MentorFeedbackOutput, MissionRecommendationOutput, WeeklyReportGenerationOutput, WeeklySummaryOutput } from "../../modules/weekly-report/weekly-report.types.js";
import { MissionDifficulty } from "../../modules/mission/mission.enums.js";
import { MonthlyReportAIOutput } from "../../modules/monthly-report/monthly-report-ai.types.js";
import type { ResumeSkillExtractionOutput } from "../../modules/resume/resume.types.js";
import type {
    DiscoveryAssistantMessageOutput,
    DiscoveryCandidateGenerationOutput,
    DiscoveryCounselorOutput,
} from "../../modules/discovery/discovery.types.js";

class AIValidator {

    validateRoadmap(
        response: unknown
    ): RoadmapGenerationOutput {

        if (
            !response ||
            typeof response !== "object"
        ) {
            throw new Error(
                "AI response must be an object."
            );
        }

        const roadmap =
            response as RoadmapGenerationOutput;


        if (
            typeof roadmap.title !== "string" ||
            roadmap.title.trim().length === 0
        ) {
            throw new Error(
                "Roadmap title is required."
            );
        }

        if (
            !Array.isArray(roadmap.roadmapItems) ||
            roadmap.roadmapItems.length === 0
        ) {
            throw new Error(
                "Roadmap must contain at least one roadmap item."
            );
        }

        roadmap.roadmapItems.forEach(
            (item, index) =>
                this.validateRoadmapItem(
                    item,
                    index
                )
        );

        const orders =
            roadmap.roadmapItems.map(
                item => item.order
            );

        const uniqueOrders =
            new Set(orders);

        if (
            orders.length !== uniqueOrders.size
        ) {
            throw new Error(
                "Roadmap contains duplicate item orders."
            );
        }

        const sortedOrders =
            [...orders].sort(
                (a, b) => a - b
            );

        sortedOrders.forEach(
            (order, index) => {

                if (order !== index + 1) {
                    throw new Error(
                        "Roadmap item orders must start at 1 and be sequential."
                    );
                }

            }
        );

        return roadmap;
    }

    private validateRoadmapItem(
        item: RoadmapItemOutput,
        index: number
    ): void {

        if (
            !Number.isInteger(item.order) ||
            item.order < 1
        ) {
            throw new Error(
                `Roadmap item ${index} has an invalid order.`
            );
        }

        if (
            !Object.values(
                RoadmapItemType
            ).includes(item.type)
        ) {
            throw new Error(
                `Roadmap item ${index} has an invalid type.`
            );
        }

        if (
            item.type === RoadmapItemType.TOPIC
        ) {

            if (
                typeof item.skillId !== "string" ||
                !Types.ObjectId.isValid(
                    item.skillId
                )
            ) {
                throw new Error(
                    `Roadmap item ${index} must contain a valid skillId.`
                );
            }

        } else {

            if (
                item.skillId !== undefined &&
                item.skillId !== null
            ) {
                throw new Error(
                    `Roadmap item ${index} must not contain skillId because only TOPIC items can have it.`
                );
            }

        }

        if (
            typeof item.title !== "string" ||
            item.title.trim().length === 0
        ) {
            throw new Error(
                `Roadmap item ${index} must have a valid title.`
            );
        }

        if (
            typeof item.description !== "string" ||
            item.description.trim().length === 0
        ) {
            throw new Error(
                `Roadmap item ${index} must have a valid description.`
            );
        }

        if (
            !Number.isFinite(
                item.estimatedHours
            ) ||
            item.estimatedHours <= 0
        ) {
            throw new Error(
                `Roadmap item ${index} has invalid estimated hours.`
            );
        }

        if (
            typeof item.aiReason !== "string" ||
            item.aiReason.trim().length === 0
        ) {
            throw new Error(
                `Roadmap item ${index} must contain an AI reason.`
            );
        }

        if (
            item.metadata !== undefined &&
            (
                typeof item.metadata !== "object" ||
                item.metadata === null
            )
        ) {
            throw new Error(
                `Roadmap item ${index} has invalid metadata.`
            );
        }

    }

    validateDailyTasks(
        response: unknown,
        allowedRoadmapItemIds: string[],
        allowedRevisionSkillIds: string[]
    ): DailyTaskGenerationOutput {

        if (!Array.isArray(response)) {

            throw new Error(
                "AI response must be an array."
            );

        }

        if (response.length !== 6) {

            throw new Error(
                "AI must generate exactly 6 daily tasks."
            );

        }

        const tasks =
            response as DailyTaskGenerationOutput;

        const allowedRoadmapIds =
            new Set<string>(
                allowedRoadmapItemIds
            );

        const allowedRevisionIds =
            new Set<string>(
                allowedRevisionSkillIds
            );

        tasks.forEach(
            (task, index) =>
                this.validateDailyTask(
                    task,
                    index,
                    allowedRoadmapIds,
                    allowedRevisionIds
                )
        );

        const dayNumbers =
            tasks.map(
                task =>
                    task.dayNumber
            );

        const uniqueDays =
            new Set(
                dayNumbers
            );

        if (uniqueDays.size !== 6) {

            throw new Error(
                "Duplicate day numbers found."
            );

        }

        const sortedDays =
            [...dayNumbers].sort(
                (a, b) =>
                    a - b
            );

        sortedDays.forEach(
            (day, index) => {

                if (
                    day !== index + 1
                ) {

                    throw new Error(
                        "Day numbers must be sequential from 1 to 6."
                    );

                }

            }
        );

        const assignedRoadmapItemIds =
            new Set<string>(
                tasks.flatMap(
                    task =>
                        task.roadmapItemIds ?? []
                )
            );

        for (
            const allowedId
            of allowedRoadmapIds
        ) {

            if (
                !assignedRoadmapItemIds.has(
                    allowedId
                )
            ) {

                throw new Error(
                    `Roadmap item ${allowedId} was not assigned to any daily task.`
                );

            }

        }

        /*
         * Every required revision skill must
         * appear somewhere in the plan.
         */

        const assignedRevisionSkillIds =
            new Set<string>(
                tasks.flatMap(
                    task =>
                        task.revisionSkillIds ?? []
                )
            );

        for (
            const allowedRevisionId
            of allowedRevisionIds
        ) {

            if (
                !assignedRevisionSkillIds.has(
                    allowedRevisionId
                )
            ) {

                throw new Error(
                    `Revision skill ${allowedRevisionId} was not assigned to any daily task.`
                );

            }

        }

        return tasks;
    }

    private validateDailyTask(
        task: DailyTaskOutput,
        index: number,
        allowedRoadmapItemIds: Set<string>,
        allowedRevisionSkillIds: Set<string>
    ): void {

        /*
         * Day number
         */

        if (
            !Number.isInteger(
                task.dayNumber
            )
        ) {

            throw new Error(
                `Daily task ${index} has an invalid day number.`
            );

        }

        /*
         * Roadmap item IDs
         */

        if (
            !Array.isArray(
                task.roadmapItemIds
            )
        ) {

            throw new Error(
                `Daily task ${index} must contain roadmapItemIds as an array.`
            );

        }

        const uniqueTaskRoadmapIds =
            new Set(
                task.roadmapItemIds
            );

        if (
            uniqueTaskRoadmapIds.size !==
            task.roadmapItemIds.length
        ) {

            throw new Error(
                `Daily task ${index} contains duplicate roadmapItemIds.`
            );

        }

        task.roadmapItemIds.forEach(
            roadmapItemId => {

                if (
                    typeof roadmapItemId !==
                    "string"
                ) {

                    throw new Error(
                        `Daily task ${index} contains an invalid roadmapItemId.`
                    );

                }

                if (
                    !Types.ObjectId.isValid(
                        roadmapItemId
                    )
                ) {

                    throw new Error(
                        `Daily task ${index} contains an invalid roadmapItemId.`
                    );

                }

                if (
                    !allowedRoadmapItemIds.has(
                        roadmapItemId
                    )
                ) {

                    throw new Error(
                        `Daily task ${index} references roadmap item ${roadmapItemId}, which does not belong to this mission.`
                    );

                }

            }
        );

        /*
         * Revision skill IDs
         */

        if (
            !Array.isArray(
                task.revisionSkillIds
            )
        ) {

            throw new Error(
                `Daily task ${index} must contain revisionSkillIds as an array.`
            );

        }

        const uniqueRevisionSkillIds =
            new Set(
                task.revisionSkillIds
            );

        if (
            uniqueRevisionSkillIds.size !==
            task.revisionSkillIds.length
        ) {

            throw new Error(
                `Daily task ${index} contains duplicate revisionSkillIds.`
            );

        }

        task.revisionSkillIds.forEach(
            revisionSkillId => {

                if (
                    typeof revisionSkillId !==
                    "string"
                ) {

                    throw new Error(
                        `Daily task ${index} contains an invalid revisionSkillId.`
                    );

                }

                if (
                    !Types.ObjectId.isValid(
                        revisionSkillId
                    )
                ) {

                    throw new Error(
                        `Daily task ${index} contains an invalid revisionSkillId.`
                    );

                }

                if (
                    !allowedRevisionSkillIds.has(
                        revisionSkillId
                    )
                ) {

                    throw new Error(
                        `Daily task ${index} references revision skill ${revisionSkillId}, which is not allowed for this mission.`
                    );

                }

            }
        );

        /*
         * A day cannot contain no work.
         *
         * Valid:
         * roadmap only
         * revision only
         * roadmap + revision
         */

        if (
            task.roadmapItemIds.length === 0 &&
            task.revisionSkillIds.length === 0
        ) {

            throw new Error(
                `Daily task ${index} must contain at least one roadmap item or revision skill.`
            );

        }

        /*
         * Title
         */

        if (
            typeof task.title !== "string" ||
            task.title.trim().length === 0
        ) {

            throw new Error(
                `Daily task ${index} must contain a title.`
            );

        }

        /*
         * Description
         */

        if (
            typeof task.description !== "string" ||
            task.description.trim().length === 0
        ) {

            throw new Error(
                `Daily task ${index} must contain a description.`
            );

        }

        /*
         * Topics
         */

        if (
            !Array.isArray(
                task.topics
            ) ||
            task.topics.length === 0
        ) {

            throw new Error(
                `Daily task ${index} must contain topics.`
            );

        }

        task.topics.forEach(
            (topic, topicIndex) => {

                if (
                    typeof topic !== "string" ||
                    topic.trim().length === 0
                ) {

                    throw new Error(
                        `Daily task ${index} has an invalid topic at index ${topicIndex}.`
                    );

                }

            }
        );

        /*
         * Estimated minutes
         */

        if (
            !Number.isInteger(
                task.estimatedMinutes
            ) ||
            task.estimatedMinutes <= 0
        ) {

            throw new Error(
                `Daily task ${index} has invalid estimated minutes.`
            );

        }

    }

    validateWeeklyReport(
        response: unknown
    ): WeeklyReportGenerationOutput {

        if (
            !response ||
            typeof response !== "object"
        ) {
            throw new Error(
                "AI response must be an object."
            );
        }

        const report =
            response as WeeklyReportGenerationOutput;

        this.validateWeeklySummary(
            report.summary
        );

        this.validateMentorFeedback(
            report.mentorFeedback
        );

        this.validateMissionRecommendation(
            report.recommendation
        );

        return report;

    }

    private validateWeeklySummary(
        summary: WeeklySummaryOutput
    ): void {

        if (
            !summary ||
            typeof summary !== "object"
        ) {
            throw new Error(
                "Weekly summary is required."
            );
        }

        if (
            typeof summary.summary !== "string" ||
            summary.summary.trim().length === 0
        ) {
            throw new Error(
                "Weekly summary is required."
            );
        }

        if (
            !Array.isArray(
                summary.achievements
            )
        ) {
            throw new Error(
                "Achievements must be an array."
            );
        }

        summary.achievements.forEach(
            (achievement, index) => {

                if (
                    typeof achievement !== "string" ||
                    achievement.trim().length === 0
                ) {
                    throw new Error(
                        `Achievement ${index} is invalid.`
                    );
                }

            }
        );

        if (
            !Array.isArray(
                summary.improvements
            )
        ) {
            throw new Error(
                "Improvements must be an array."
            );
        }

        summary.improvements.forEach(
            (improvement, index) => {

                if (
                    typeof improvement !== "string" ||
                    improvement.trim().length === 0
                ) {
                    throw new Error(
                        `Improvement ${index} is invalid.`
                    );
                }

            }
        );

    }

    private validateMentorFeedback(
        mentorFeedback: MentorFeedbackOutput
    ): void {

        if (
            !mentorFeedback ||
            typeof mentorFeedback !== "object"
        ) {
            throw new Error(
                "Mentor feedback is required."
            );
        }

        if (
            typeof mentorFeedback.advice !== "string" ||
            mentorFeedback.advice.trim().length === 0
        ) {
            throw new Error(
                "Mentor advice is required."
            );
        }

        if (
            typeof mentorFeedback.motivationMessage !== "string" ||
            mentorFeedback.motivationMessage.trim().length === 0
        ) {
            throw new Error(
                "Motivation message is required."
            );
        }

    }

    private validateMissionRecommendation(
        recommendation: MissionRecommendationOutput
    ): void {

        if (
            !recommendation ||
            typeof recommendation !== "object"
        ) {
            throw new Error(
                "Mission recommendation is required."
            );
        }

        if (
            !Array.isArray(
                recommendation.weakSkills
            )
        ) {
            throw new Error(
                "Weak skills must be an array."
            );
        }

        recommendation.weakSkills.forEach(
            (skill, index) => {

                if (
                    typeof skill !== "string" ||
                    skill.trim().length === 0
                ) {
                    throw new Error(
                        `Weak skill ${index} is invalid.`
                    );
                }

            }
        );

        if (
            !Array.isArray(
                recommendation.revisionTopics
            )
        ) {
            throw new Error(
                "Revision topics must be an array."
            );
        }

        recommendation.revisionTopics.forEach(
            (topic, index) => {

                if (
                    typeof topic !== "string" ||
                    topic.trim().length === 0
                ) {
                    throw new Error(
                        `Revision topic ${index} is invalid.`
                    );
                }

            }
        );

        if (
            !Object.values(
                MissionDifficulty
            ).includes(
                recommendation.recommendedDifficulty
            )
        ) {
            throw new Error(
                "Invalid recommended difficulty."
            );
        }

        if (
            !Number.isInteger(
                recommendation.recommendedStudyHours
            ) ||
            recommendation.recommendedStudyHours <= 0
        ) {
            throw new Error(
                "Recommended study hours must be a positive integer."
            );
        }

        if (
            typeof recommendation.prioritizeRevision !== "boolean"
        ) {
            throw new Error(
                "prioritizeRevision must be a boolean."
            );
        }

        if (
            typeof recommendation.skipCompletedTopics !== "boolean"
        ) {
            throw new Error(
                "skipCompletedTopics must be a boolean."
            );
        }

    }

    /*
|--------------------------------------------------------------------------
| Validate Monthly Report
|--------------------------------------------------------------------------
*/

    validateMonthlyReport(
        data:
            unknown
    ): MonthlyReportAIOutput {

        /*
         * Root Object
         */

        if (
            !data ||
            typeof data !==
            "object" ||
            Array.isArray(data)
        ) {

            throw new Error(
                "Invalid monthly report AI response."
            );
        }


        const report =
            data as
            Record<
                string,
                unknown
            >;


        /*
         * Summary
         */

        if (
            typeof report.summary !==
            "string" ||
            report.summary
                .trim()
                .length === 0
        ) {

            throw new Error(
                "Invalid monthly report summary."
            );
        }


        /*
         * Strengths
         */

        const strengths =
            this.validateStringArray(
                report.strengths,
                "strengths",
                5
            );


        /*
         * Concerns
         */

        const concerns =
            this.validateStringArray(
                report.concerns,
                "concerns",
                5
            );


        /*
         * Recommendations
         */

        const recommendations =
            this.validateStringArray(
                report.recommendations,
                "recommendations",
                5
            );


        /*
         * Validated Output
         */

        return {

            summary:
                report.summary.trim(),

            strengths,

            concerns,

            recommendations,
        };
    }

    /*
|--------------------------------------------------------------------------
| Validate String Array
|--------------------------------------------------------------------------
*/

    private validateStringArray(
        value:
            unknown,

        fieldName:
            string,

        maxItems?:
            number
    ): string[] {

        /*
         * Must Be An Array
         */

        if (
            !Array.isArray(
                value
            )
        ) {

            throw new Error(
                `${fieldName} must be an array.`
            );
        }


        /*
         * Maximum Items
         */

        if (
            maxItems !== undefined &&
            value.length > maxItems
        ) {

            throw new Error(
                `${fieldName} must contain at most ${maxItems} items.`
            );
        }


        /*
         * Validate Every Item
         */

        const validatedItems =
            value.map(
                (
                    item,
                    index
                ) => {

                    if (
                        typeof item !==
                        "string"
                    ) {

                        throw new Error(
                            `${fieldName}[${index}] must be a string.`
                        );
                    }


                    const trimmedItem =
                        item.trim();


                    if (
                        trimmedItem.length ===
                        0
                    ) {

                        throw new Error(
                            `${fieldName}[${index}] must not be empty.`
                        );
                    }


                    return trimmedItem;
                }
            );


        return validatedItems;
    }

  validateDiscoveryAssistantMessage(data: unknown): DiscoveryAssistantMessageOutput {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Discovery assistant response must be an object.');
    }

    const response = data as Record<string, unknown>;

    if (typeof response.message !== 'string' || response.message.trim().length === 0) {
      throw new Error('Discovery assistant message is required.');
    }

    const message = response.message.trim();

    if (message.length > 1200) {
      throw new Error('Discovery assistant message is too long.');
    }

    return {
      message,
    };
  }

  validateDiscoveryCounselorResponse(data: unknown): DiscoveryCounselorOutput {
    const { message } = this.validateDiscoveryAssistantMessage(data);

    const response = data as Record<string, unknown>;
    const rawTopics = response.coveredTopics;
    const coveredTopics = Array.isArray(rawTopics)
      ? Array.from(
          new Set(
            rawTopics
              .filter((topic): topic is string => typeof topic === 'string')
              .map((topic) => topic.trim().toLowerCase())
              .filter((topic) => topic.length > 0 && topic.length <= 60)
          )
        ).slice(0, 10)
      : [];

    const rawSuggested = response.suggestedReplies;
    const suggestedReplies = Array.isArray(rawSuggested)
      ? Array.from(
          new Set(
            rawSuggested
              .filter((item): item is string => typeof item === 'string')
              .map((item) => item.trim())
              .filter((item) => item.length > 0 && item.length <= 80)
          )
        ).slice(0, 4)
      : [];

    return {
      message,
      isReadyForRecommendations: response.isReadyForRecommendations === true,
      coveredTopics,
      suggestedReplies,
    };
  }

  validateDiscoveryCandidateGeneration(data: unknown): DiscoveryCandidateGenerationOutput {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Discovery candidate response must be an object.');
    }

    const response = data as Record<string, unknown>;

    if (
      !Array.isArray(response.candidates) ||
      response.candidates.length === 0 ||
      response.candidates.length > 3
    ) {
      throw new Error('Discovery must return between one and three candidates.');
    }

    const candidates = response.candidates.map((candidate, index) => {
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
        throw new Error(`Discovery candidate ${index} must be an object.`);
      }

      const item = candidate as Record<string, unknown>;

      if (
        typeof item.roleSlug !== 'string' ||
        item.roleSlug.trim().length === 0 ||
        item.roleSlug.trim().length > 150
      ) {
        throw new Error(`Discovery candidate ${index} has an invalid role slug.`);
      }

      if (
        typeof item.rationale !== 'string' ||
        item.rationale.trim().length === 0 ||
        item.rationale.trim().length > 800
      ) {
        throw new Error(`Discovery candidate ${index} has an invalid rationale.`);
      }

      if (
        typeof item.rank !== 'number' ||
        !Number.isInteger(item.rank) ||
        item.rank < 1 ||
        item.rank > 3
      ) {
        throw new Error(`Discovery candidate ${index} has an invalid rank.`);
      }

      return {
        roleSlug: item.roleSlug.trim().toLowerCase(),
        rationale: item.rationale.trim(),
        rank: item.rank,
      };
    });

    const roleSlugs = new Set(candidates.map((candidate) => candidate.roleSlug));

    if (roleSlugs.size !== candidates.length) {
      throw new Error('Discovery candidates must have unique role slugs.');
    }

    const ranks = candidates.map((candidate) => candidate.rank).sort((a, b) => a - b);

    ranks.forEach((rank, index) => {
      if (rank !== index + 1) {
        throw new Error('Discovery candidate ranks must be sequential from 1.');
      }
    });

    return {
      candidates,
    };
  }

    validateResumeSkillExtraction(
        data: unknown
    ): ResumeSkillExtractionOutput {
        if (
            !data ||
            typeof data !== "object" ||
            Array.isArray(data)
        ) {
            throw new Error(
                "Resume skill extraction response must be an object."
            );
        }

        const response =
            data as Record<string, unknown>;

        if (!Array.isArray(response.skills)) {
            throw new Error(
                "Resume skill extraction response must contain a skills array."
            );
        }

        if (response.skills.length > 50) {
            throw new Error(
                "Resume skill extraction returned too many skills."
            );
        }

        const skills = response.skills.map(
            (skill, index) => {
                if (
                    !skill ||
                    typeof skill !== "object" ||
                    Array.isArray(skill)
                ) {
                    throw new Error(
                        `Resume skill ${index} must be an object.`
                    );
                }

                const candidate =
                    skill as Record<string, unknown>;

                if (
                    typeof candidate.name !== "string" ||
                    candidate.name.trim().length === 0 ||
                    candidate.name.trim().length > 120
                ) {
                    throw new Error(
                        `Resume skill ${index} has an invalid name.`
                    );
                }

                if (
                    typeof candidate.evidence !== "string" ||
                    candidate.evidence.trim().length === 0 ||
                    candidate.evidence.trim().length > 500
                ) {
                    throw new Error(
                        `Resume skill ${index} has invalid evidence.`
                    );
                }

                if (
                    typeof candidate.confidence !== "number" ||
                    !Number.isFinite(candidate.confidence) ||
                    candidate.confidence < 0 ||
                    candidate.confidence > 1
                ) {
                    throw new Error(
                        `Resume skill ${index} has invalid confidence.`
                    );
                }

                return {
                    name: candidate.name.trim(),
                    evidence: candidate.evidence.trim(),
                    confidence: candidate.confidence,
                };
            }
        );

        return {
            skills,
        };
    }
}

export const aiValidator =
    new AIValidator();