import { lazy, Suspense, type ComponentType } from "react";
import { RouteLoader } from "../../components/ui/RouteLoader";

function withLazy(
  loader: () => Promise<{ default: ComponentType }>
) {
  const LazyComponent = lazy(loader);
  return function LazyRoute() {
    return (
      <Suspense fallback={<RouteLoader />}>
        <LazyComponent />
      </Suspense>
    );
  };
}

export const LandingPage = withLazy(() => import("../../features/public/landing/pages/LandingPage"));
export const NotFoundPage = withLazy(() => import("../../features/public/pages/NotFoundPage"));

export const LoginPage = withLazy(() => import("../../features/auth/pages/LoginPage"));
export const RegisterPage = withLazy(() => import("../../features/auth/pages/RegisterPage"));
export const AppEntry = withLazy(() => import("../../features/auth/components/AppEntry"));

export const CareerDirectionPage = withLazy(() => import("../../features/career-setup/pages/CareerDirectionPage"));
export const CareerDomainPage = withLazy(() => import("../../features/career-setup/pages/CareerDomainPage"));
export const CareerRolePage = withLazy(() => import("../../features/career-setup/pages/CareerRolePage"));
export const CareerJourneyPage = withLazy(() => import("../../features/career-setup/pages/CareerJourneyPage"));

export const WorkspacePage = withLazy(() => import("../../features/workspace/pages/WorkspacePage"));
export const CareerDiscoveryPage = withLazy(() => import("../../features/discovery/pages/CareerDiscoveryPage"));
export const InitialAssessmentPage = withLazy(() => import("../../features/initial-assessment/pages/InitialAssessmentPage"));
export const RoadmapPage = withLazy(() => import("../../features/roadmap/pages/RoadmapPage"));
export const AssessmentsPage = withLazy(() => import("../../features/assessment/pages/AssessmentsPage"));
export const AssessmentDetailPage = withLazy(() => import("../../features/assessment/pages/AssessmentDetailPage"));
export const MissionsPage = withLazy(() => import("../../features/mission/pages/MissionsPage"));
export const MissionDetailsPage = withLazy(() => import("../../features/mission/pages/MissionDetailsPage"));
export const WeeklyReviewPage = withLazy(() => import("../../features/weekly-review/pages/WeeklyReviewPage"));
export const WeeklyReportsPage = withLazy(() => import("../../features/weekly-report/pages/WeeklyReportsPage"));
export const WeeklyReportDetailsPage = withLazy(() => import("../../features/weekly-report/pages/WeeklyReportDetailsPage"));
export const ProfilePage = withLazy(() => import("../../features/profile/pages/ProfilePage"));
export const MonthlyReportsPage = withLazy(() => import("../../features/monthly-reports/pages/MonthlyReportsPage"));
export const MonthlyReportDetailsPage = withLazy(() => import("../../features/monthly-reports/pages/MonthlyReportDetailsPage"));
export const ReadinessPage = withLazy(() => import("../../features/readiness/pages/ReadinessPage"));
export const PracticeHubPage = withLazy(() => import("../../features/practice/pages/PracticeHubPage"));
export const CodingWorkspacePage = withLazy(() => import("../../features/practice/pages/CodingWorkspacePage"));
export const QuizWorkspacePage = withLazy(() => import("../../features/practice/pages/QuizWorkspacePage"));
export const InterviewWorkspacePage = withLazy(() => import("../../features/practice/pages/InterviewWorkspacePage"));
