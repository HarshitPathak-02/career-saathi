import { createBrowserRouter } from "react-router-dom";

import PublicLayout from "../../layouts/PublicLayout";
import ProtectedLayout from "../../layouts/ProtectedLayout";
import AppLayout from "../../layouts/AppLayout";
import OnboardingGuard from "../../routes/OnboardingGuard";
import WorkspaceGuard from "../../routes/WorkspaceGuard";
import {
  AppEntry,
  AssessmentDetailPage,
  AssessmentsPage,
  CareerDirectionPage,
  CareerDiscoveryPage,
  CareerDomainPage,
  CareerJourneyPage,
  CareerRolePage,
  CodingWorkspacePage,
  InitialAssessmentPage,
  InterviewWorkspacePage,
  LandingPage,
  LoginPage,
  MissionDetailsPage,
  MissionsPage,
  MonthlyReportDetailsPage,
  MonthlyReportsPage,
  NotFoundPage,
  PracticeHubPage,
  ProfilePage,
  QuizWorkspacePage,
  ReadinessPage,
  RegisterPage,
  RoadmapPage,
  WeeklyReportDetailsPage,
  WeeklyReportsPage,
  WeeklyReviewPage,
  WorkspacePage,
} from "./lazyPages";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },

  {
    element: <ProtectedLayout />,
    children: [
      {
        path: "/app",
        element: <AppEntry />,
      },

      {
        element: <OnboardingGuard />,
        children: [
          {
            path: "/career-direction",
            element: <CareerDirectionPage />,
          },
          {
            path: "/career-domain",
            element: <CareerDomainPage />,
          },
          {
            path: "/career-role",
            element: <CareerRolePage />,
          },
          {
            path: "/career-journey",
            element: <CareerJourneyPage />,
          },
        ],
      },

      {
        path: "/discovery",
        element: <CareerDiscoveryPage />,
      },

      {
        element: <WorkspaceGuard />,
        children: [
          {
            element: <AppLayout />,
            children: [
              {
                path: "/workspace",
                element: <WorkspacePage />,
              },
              {
                path: "/roadmap",
                element: <RoadmapPage />,
              },
              {
                path: "/assessments",
                element: <AssessmentsPage />,
              },
              {
                path: "/assessments/:assessmentId",
                element: <AssessmentDetailPage />,
              },
              {
                path: "/practice",
                element: <PracticeHubPage />,
              },
              {
                path: "/missions",
                element: <MissionsPage />,
              },
              {
                path: "/missions/:missionId",
                element: <MissionDetailsPage />,
              },
              {
                path: "/weekly-review",
                element: <WeeklyReviewPage />,
              },
              {
                path: "/weekly-reports",
                element: <WeeklyReportsPage />,
              },
              {
                path: "/weekly-reports/:reportId",
                element: <WeeklyReportDetailsPage />,
              },
              {
                path: "/monthly-reports",
                element: <MonthlyReportsPage />,
              },
              {
                path: "/monthly-reports/:reportNumber",
                element: <MonthlyReportDetailsPage />,
              },
              {
                path: "/readiness",
                element: <ReadinessPage />,
              },
              {
                path: "/profile",
                element: <ProfilePage />,
              },
            ],
          },
          {
            path: "/initial-assessment",
            element: <InitialAssessmentPage />,
          },
          {
            path: "/practice/coding/:slug",
            element: <CodingWorkspacePage />,
          },
          {
            path: "/practice/quiz/:quizId",
            element: <QuizWorkspacePage />,
          },
          {
            path: "/practice/interview/:sessionId",
            element: <InterviewWorkspacePage />,
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
