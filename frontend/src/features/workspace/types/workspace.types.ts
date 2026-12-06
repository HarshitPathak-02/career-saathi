import type { TaskResource } from "../../mission/types/daily-task.types";

export const WorkspaceState = {
    INITIAL_ASSESSMENT: "initial_assessment",

    ROADMAP_PENDING: "roadmap_pending",

    MISSION_PENDING: "mission_pending",

    NEXT_MISSION_PENDING:
        "next_mission_pending",

    ACTIVE: "active",

    ROADMAP_COMPLETED:
        "roadmap_completed",

    READINESS:
        "readiness",
    READY:
        "ready",
} as const;

export type WorkspaceState =
    typeof WorkspaceState[keyof typeof WorkspaceState];


/*
|--------------------------------------------------------------------------
| Daily Task
|--------------------------------------------------------------------------
*/

export const DailyTaskStatus = {
    PENDING: "PENDING",

    COMPLETED: "COMPLETED",

    SKIPPED: "SKIPPED",
} as const;

export type DailyTaskStatus =
    typeof DailyTaskStatus[keyof typeof DailyTaskStatus];


export const DailyTaskType = {
    STUDY: "STUDY",

    REVIEW: "REVIEW",
} as const;

export type DailyTaskType =
    typeof DailyTaskType[keyof typeof DailyTaskType];


/*
|--------------------------------------------------------------------------
| User
|--------------------------------------------------------------------------
*/

export interface WorkspaceUser {
    id: string;

    fullName: string;
}


/*
|--------------------------------------------------------------------------
| Career Journey
|--------------------------------------------------------------------------
*/

export interface WorkspaceCareerJourney {
    id: string;

    roleId: string;
    domainId: string;

    targetRole: string;

    targetDomain: string;

    targetCompany: string;

    targetDurationMonths: number;

    dailyStudyHours: number;
}


/*
|--------------------------------------------------------------------------
| Active Mission
|--------------------------------------------------------------------------
*/

export interface WorkspaceActiveMission {
    id: string;

    missionNumber: number;

    startDate: string;

    endDate: string;

    status: string;
}

export interface WorkspaceToday {
    dayNumber: number;

    remainingDays: number;
}


/*
|--------------------------------------------------------------------------
| Daily Task
|--------------------------------------------------------------------------
*/

export interface WorkspaceDailyTask {
    id: string;

    dayNumber: number;

    title: string;

    description: string;

    topics: string[];

    estimatedMinutes: number;

    status: DailyTaskStatus;

    type: DailyTaskType;

    resources?: TaskResource[];

    completedAt: string | null;
}


/*
|--------------------------------------------------------------------------
| Overview
|--------------------------------------------------------------------------
*/

export interface WorkspaceOverview {
    currentMission: number;

    currentWeek: number;

    completedTasks: number;

    totalTasks: number;

    progressPercentage: number;

    streak: number;
}


/*
|--------------------------------------------------------------------------
| Actions
|--------------------------------------------------------------------------
*/

export interface WorkspaceActions {
    canStartAssessment: boolean;

    canGenerateRoadmap: boolean;

    canStartJourney: boolean;
}


/*
|--------------------------------------------------------------------------
| Workspace
|--------------------------------------------------------------------------
*/

export interface Workspace {
    workspaceState: WorkspaceState;

    initialAssessmentId?: string | null;

    user: WorkspaceUser;

    careerJourney: WorkspaceCareerJourney;

    overview: WorkspaceOverview;

    actions: WorkspaceActions;

    activeMission: WorkspaceActiveMission | null;

    tasks: WorkspaceDailyTask[];

    today: WorkspaceToday | null;

    todayTask: WorkspaceDailyTask | null;

    nextMissionAvailableAt: string | null;
}