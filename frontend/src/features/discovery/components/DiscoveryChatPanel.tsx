import { useEffect, useRef } from "react";

import { AlertCircle, Loader2, Sparkles } from "lucide-react";

import Button from "../../../components/ui/Button/Button";

import {
  DISCOVERY_MIN_ANSWERS,
  DISCOVERY_QUICK_REPLIES,
  DISCOVERY_STAGE_LABELS,
  isDiscoveryWrapUp,
} from "../constants/discovery.constants";

import type { PreferredLanguage } from "../../career-setup/constants/enums";

import type {
  DiscoveryCandidate,
  DiscoveryMessage,
  DiscoverySession,
} from "../types/discovery.types";

import DiscoveryComposer from "./DiscoveryComposer";
import DiscoveryMessageBubble from "./DiscoveryMessageBubble";
import DiscoverySummary from "./DiscoverySummary";
import DiscoveryTypingIndicator from "./DiscoveryTypingIndicator";

interface DiscoveryChatPanelProps {
  session: DiscoverySession;

  messages: DiscoveryMessage[];

  candidates: DiscoveryCandidate[];

  selectedCandidateId: string | null;

  selectingCandidateId: string | null;

  isSending: boolean;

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

  error: string | null;

  onSend: (answer: string) => Promise<boolean>;

  onGenerateRecommendations: () => void;

  onRestart: () => void;

  onContinue: () => void;

  onSelectCandidate: (candidateId: string) => void;
}

const DiscoveryChatPanel = ({
  session,
  messages,
  candidates,
  selectedCandidateId,
  selectingCandidateId,
  isSending,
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
  error,
  onSend,
  onGenerateRecommendations,
  onRestart,
  onContinue,
  onSelectCandidate,
}: DiscoveryChatPanelProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isWrapUp = isDiscoveryWrapUp(session.currentStage);

  const answerCount = messages.filter(
    (message) => message.senderRole === "user",
  ).length;

  const latestAssistantMessage = [...messages]
    .reverse()
    .find((message) => message.senderRole === "assistant");

  const rawSuggestedReplies = latestAssistantMessage?.metadata?.suggestedReplies;
  const dynamicQuickReplies = Array.isArray(rawSuggestedReplies)
    ? rawSuggestedReplies.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : [];

  const quickReplies =
    session.currentStage === "completed"
      ? [
          "Compare my top matches",
          "Focus on govt exams (UPSC/SSC/CDS)",
          "Focus on tech & software paths",
        ]
      : dynamicQuickReplies.length > 0
        ? dynamicQuickReplies
        : (DISCOVERY_QUICK_REPLIES[session.currentStage] ?? []);

  const canRequestRecommendationsEarly =
    !isWrapUp && answerCount >= DISCOVERY_MIN_ANSWERS;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      block: "end",
    });
  }, [messages.length, isSending]);

  return (
    <section
      className="
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
      "
    >
      <div className="border-b border-slate-200 p-5 sm:p-6">
        <div
          className="
            flex
            flex-col
            gap-3
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <p
              className="
                text-xs
                font-semibold
                uppercase
                tracking-wide
                text-blue-600
              "
            >
              {isWrapUp ? "Career discovery" : "In conversation"}
            </p>

            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {DISCOVERY_STAGE_LABELS[session.currentStage]}
            </h2>
          </div>

          <span
            className="
              inline-flex
              w-fit
              items-center
              gap-1.5
              rounded-full
              bg-slate-100
              px-3
              py-1.5
              text-xs
              font-semibold
              text-slate-600
            "
          >
            <Sparkles size={13} />
            {isWrapUp ? "Matches ready" : "Unlimited AI Counselor"}
          </span>
        </div>

        {!isWrapUp && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
            <p className="text-xs text-slate-500">
              Open-ended career counseling — chat freely until you feel clear and connected to your direction.
            </p>

            {canRequestRecommendationsEarly && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={onGenerateRecommendations}
                disabled={isSending || isGeneratingRecommendations}
              >
                <span className="inline-flex items-center gap-1.5 text-xs">
                  {isGeneratingRecommendations ? (
                    <>
                      <Loader2 size={13} className="animate-spin" />
                      Preparing matches...
                    </>
                  ) : (
                    <>
                      <Sparkles size={13} />
                      I&apos;m Clear — Show Career Matches
                    </>
                  )}
                </span>
              </Button>
            )}
          </div>
        )}
      </div>

      <div
        className="
          max-h-128
          min-h-72
          overflow-y-auto
          bg-slate-50/70
          p-4
          sm:p-6
        "
        aria-live="polite"
      >
        <div className="space-y-4">
          {messages.map((message) => (
            <DiscoveryMessageBubble key={message.id} message={message} />
          ))}

          {messages.length === 0 && !isSending && (
            <p className="py-8 text-center text-sm text-slate-500">
              Your conversation will appear here.
            </p>
          )}

          {isSending && <DiscoveryTypingIndicator />}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {error && (
        <div
          className="
            flex
            items-start
            gap-3
            border-t
            border-red-200
            bg-red-50
            px-5
            py-4
          "
          role="alert"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" />

          <p className="text-sm leading-6 text-red-700">{error}</p>
        </div>
      )}

      {isWrapUp ? (
        <>
          <DiscoverySummary
            stage={session.currentStage}
            candidates={candidates}
            selectedCandidateId={selectedCandidateId}
            selectingCandidateId={selectingCandidateId}
            isRestarting={isRestarting}
            isGeneratingRecommendations={isGeneratingRecommendations}
            dailyStudyHours={dailyStudyHours}
            targetDurationMonths={targetDurationMonths}
            preferredLanguage={preferredLanguage}
            targetCompany={targetCompany}
            isSavingPreferences={isSavingPreferences}
            onDailyStudyHoursChange={onDailyStudyHoursChange}
            onTargetDurationChange={onTargetDurationChange}
            onPreferredLanguageChange={onPreferredLanguageChange}
            onTargetCompanyChange={onTargetCompanyChange}
            onContinue={onContinue}
            onGenerateRecommendations={onGenerateRecommendations}
            onRestart={onRestart}
            onSelectCandidate={onSelectCandidate}
          />

          {session.currentStage === "completed" && (
            <div className="border-t border-slate-200 bg-slate-50/40 p-4 sm:p-5">
              <p className="mb-3 text-xs font-medium text-slate-600">
                Not sure yet or want to rethink these matches? Reply below to keep counseling without starting over.
              </p>

              <DiscoveryComposer
                isSending={isSending}
                quickReplies={quickReplies}
                onSend={onSend}
              />
            </div>
          )}
        </>
      ) : (
        <div className="border-t border-slate-200 p-4 sm:p-5">
          <DiscoveryComposer
            isSending={isSending}
            quickReplies={quickReplies}
            onSend={onSend}
          />
        </div>
      )}
    </section>
  );
};

export default DiscoveryChatPanel;
