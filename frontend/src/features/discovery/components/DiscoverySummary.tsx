import { ArrowRight, CheckCircle2, Clock3, RotateCcw, Sparkles } from "lucide-react";

import Button from "../../../components/ui/Button/Button";

import {
  LANGUAGE_OPTIONS,
  STUDY_HOURS_OPTIONS,
  TARGET_DURATION_OPTIONS,
} from "../../career-setup/constants/careerJourney";
import type { PreferredLanguage } from "../../career-setup/constants/enums";

import type {
  DiscoveryCandidate,
  DiscoveryStage,
} from "../types/discovery.types";

interface DiscoverySummaryProps {
  stage: DiscoveryStage;

  candidates: DiscoveryCandidate[];

  selectedCandidateId: string | null;

  selectingCandidateId: string | null;

  isRestarting: boolean;

  isGeneratingRecommendations: boolean;

  dailyStudyHours: number;

  targetDurationMonths: number;

  preferredLanguage: PreferredLanguage;

  targetCompany: string;

  isSavingPreferences: boolean;

  onDailyStudyHoursChange: (hours: number) => void;

  onTargetDurationChange: (months: number) => void;

  onPreferredLanguageChange: (language: PreferredLanguage) => void;

  onTargetCompanyChange: (value: string) => void;

  onContinue: () => void;

  onGenerateRecommendations: () => void;

  onRestart: () => void;

  onSelectCandidate: (candidateId: string) => void;
}

const DiscoverySummary = ({
  stage,
  candidates,
  selectedCandidateId,
  selectingCandidateId,
  isRestarting,
  isGeneratingRecommendations,
  dailyStudyHours,
  targetDurationMonths,
  preferredLanguage,
  targetCompany,
  isSavingPreferences,
  onDailyStudyHoursChange,
  onTargetDurationChange,
  onPreferredLanguageChange,
  onTargetCompanyChange,
  onContinue,
  onGenerateRecommendations,
  onRestart,
  onSelectCandidate,
}: DiscoverySummaryProps) => {
  const isCompleted = stage === "completed";

  const hasCandidates = candidates.length > 0;

  const selectedCandidate = candidates.find(
    (candidate) => candidate.id === selectedCandidateId,
  );

  const isGovtExamSelected = Boolean(
    selectedCandidate?.careerDomainName
      ?.toLowerCase()
      .includes("government"),
  );

  const showScheduleSetup =
    isCompleted && (!hasCandidates || Boolean(selectedCandidateId));

  return (
    <div className="border-t border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div
          className="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-green-50
            text-green-600
          "
        >
          {isCompleted ? <CheckCircle2 size={22} /> : <Sparkles size={22} />}
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {isCompleted
              ? "Career discovery complete"
              : isGeneratingRecommendations
                ? "Generating your recommendations"
                : "Your recommendations are ready to generate"}
          </h3>

          <p className="mt-1 text-sm leading-6 text-slate-600">
            {isCompleted
              ? candidates.length > 0
                ? "Select one career direction below to lock in your goal, then continue to your Initial Assessment so CareerSaathi can build your personalized roadmap."
                : "Your goal context is saved. Continue to your Initial Assessment so CareerSaathi can build your personalized roadmap."
              : isGeneratingRecommendations
                ? "CareerSaathi is reviewing your answers and matching them with career directions."
                : "Your answers are saved. CareerSaathi will use them to suggest career directions that fit your interests and preferences."}
          </p>
        </div>
      </div>

      {hasCandidates && (
        <div className="mt-5 space-y-3">
          {candidates.map((candidate) => {
            const isSelected = selectedCandidateId === candidate.id;

            const isSelecting = selectingCandidateId === candidate.id;

            return (
              <div
                key={candidate.id}
                className={`
                  rounded-xl
                  border
                  p-4
                  transition
                  ${
                    isSelected
                      ? "border-blue-300 bg-blue-50/80 ring-1 ring-blue-100"
                      : "border-slate-200 bg-slate-50/70"
                  }
                `}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    {candidate.careerDomainName && (
                      <p
                        className="
                          text-xs
                          font-semibold
                          uppercase
                          tracking-wide
                          text-blue-600
                        "
                      >
                        {candidate.careerDomainName}
                      </p>
                    )}

                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {candidate.careerRoleName ||
                        `Career direction ${candidate.rank}`}
                    </p>
                  </div>

                  <span
                    className={`
                      shrink-0
                      rounded-full
                      px-2.5
                      py-1
                      text-xs
                      font-semibold
                      shadow-sm
                      ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-white text-slate-500"
                      }
                    `}
                  >
                    {isSelected ? "Selected" : `Match ${candidate.rank}`}
                  </span>
                </div>

                {candidate.rationale && (
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {candidate.rationale}
                  </p>
                )}

                <div className="mt-4 flex justify-end">
                  <Button
                    size="sm"
                    variant={isSelected ? "primary" : "outline"}
                    loading={isSelecting}
                    disabled={isSelected || selectingCandidateId !== null}
                    onClick={() => onSelectCandidate(candidate.id)}
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      {isSelected && <CheckCircle2 size={15} />}

                      {isSelected
                        ? "Direction selected"
                        : "Choose this direction"}
                    </span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showScheduleSetup && (
        <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/40 p-4 sm:p-5">
          <div className="flex items-start gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Clock3 size={16} />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Set your daily study schedule
              </h4>
              <p className="mt-0.5 text-xs leading-5 text-slate-600">
                Tell CareerSaathi how many hours per day you can study and your target timeline so we pace your roadmap accurately.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="discovery-daily-hours"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Daily study hours
              </label>
              <select
                id="discovery-daily-hours"
                value={dailyStudyHours}
                onChange={(event) =>
                  onDailyStudyHoursChange(Number(event.target.value))
                }
                disabled={isSavingPreferences}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                {STUDY_HOURS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} / day
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="discovery-target-duration"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Target timeline
              </label>
              <select
                id="discovery-target-duration"
                value={targetDurationMonths}
                onChange={(event) =>
                  onTargetDurationChange(Number(event.target.value))
                }
                disabled={isSavingPreferences}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                {TARGET_DURATION_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="discovery-preferred-language"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Preferred language
              </label>
              <select
                id="discovery-preferred-language"
                value={preferredLanguage}
                onChange={(event) =>
                  onPreferredLanguageChange(
                    event.target.value as PreferredLanguage,
                  )
                }
                disabled={isSavingPreferences}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="discovery-target-company"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                {isGovtExamSelected
                  ? "Target exam cycle / post (optional)"
                  : "Target company or role focus (optional)"}
              </label>
              <input
                id="discovery-target-company"
                type="text"
                maxLength={100}
                value={targetCompany}
                onChange={(event) => onTargetCompanyChange(event.target.value)}
                disabled={isSavingPreferences}
                placeholder={
                  isGovtExamSelected
                    ? "e.g., SSC CGL 2026 Tier-1 & 2"
                    : "e.g., Product startups or MNCs"
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
        </div>
      )}

      <div
        className="
          mt-6
          flex
          flex-col
          gap-3
          sm:flex-row
          sm:items-center
        "
      >
        {isCompleted ? (
          <Button
            onClick={onContinue}
            loading={isSavingPreferences}
            disabled={
              selectingCandidateId !== null ||
              isSavingPreferences ||
              (hasCandidates && !selectedCandidateId)
            }
            className="w-full sm:w-auto"
          >
            <span className="inline-flex items-center justify-center gap-2">
              Continue to initial assessment
              <ArrowRight size={17} />
            </span>
          </Button>
        ) : (
          <Button
            onClick={onGenerateRecommendations}
            loading={isGeneratingRecommendations}
            className="w-full sm:w-auto"
          >
            <span className="inline-flex items-center justify-center gap-2">
              <Sparkles size={16} />
              Generate recommendations
            </span>
          </Button>
        )}

        <Button
          variant="outline"
          onClick={onRestart}
          loading={isRestarting}
          className="w-full sm:w-auto"
        >
          <span className="inline-flex items-center justify-center gap-2">
            <RotateCcw size={16} />
            Start a new discovery
          </span>
        </Button>
      </div>

      {isCompleted && hasCandidates && !selectedCandidateId && (
        <p className="mt-3 text-sm text-slate-500">
          Choose one career direction to continue.
        </p>
      )}
    </div>
  );
};

export default DiscoverySummary;
