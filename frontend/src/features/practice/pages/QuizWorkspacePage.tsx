import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ListChecks,
  Loader2,
  XCircle,
} from "lucide-react";
import { useGetWorkspaceQuery } from "../../workspace/api/workspaceApi";
import { useGetQuizQuery, useSubmitQuizMutation } from "../api/practiceApi";

const QuizWorkspacePage = () => {
  const { quizId = "" } = useParams();
  const { data: workspaceResponse } = useGetWorkspaceQuery();
  const careerJourneyId = workspaceResponse?.data?.careerJourney?.id ?? "";

  const { data, isLoading, isError } = useGetQuizQuery(
    { quizId, careerJourneyId },
    { skip: !quizId || !careerJourneyId }
  );

  const [submitQuiz, { isLoading: isSubmitting }] = useSubmitQuizMutation();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string[]>>({});
  const [optInToJourney, setOptInToJourney] = useState(false);

  const quiz = data?.data;

  const handleToggleOption = (questionId: string, optionKey: string, isMulti: boolean) => {
    if (quiz?.status === "COMPLETED") return;

    setSelectedAnswers((prev) => {
      const current = prev[questionId] ?? [];
      if (!isMulti) {
        return { ...prev, [questionId]: [optionKey] };
      }
      if (current.includes(optionKey)) {
        return { ...prev, [questionId]: current.filter((k) => k !== optionKey) };
      }
      return { ...prev, [questionId]: [...current, optionKey] };
    });
  };

  const handleSubmit = async () => {
    if (!quiz || !careerJourneyId || isSubmitting) return;

    const answers = quiz.questions.map((q) => ({
      questionId: q.id,
      selectedOptionKeys: selectedAnswers[q.id] ?? [],
    }));

    await submitQuiz({
      quizId: quiz.id,
      body: {
        careerJourneyId,
        answers,
        optInToJourney,
      },
    }).unwrap();
  };

  if (isLoading || !careerJourneyId) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3 text-slate-600">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm font-medium">Loading Practice Quiz...</p>
        </div>
      </div>
    );
  }

  if (isError || !quiz) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto h-9 w-9 text-rose-500" />
          <h2 className="text-lg font-bold text-slate-900">Quiz Not Found</h2>
          <p className="text-sm text-slate-600">
            This practice quiz session could not be loaded.
          </p>
          <Link
            to="/practice"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <ArrowLeft size={14} />
            <span>Back to Practice Hub</span>
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = quiz.status === "COMPLETED";
  const answeredCount = quiz.questions.filter(
    (q) => (selectedAnswers[q.id]?.length ?? 0) > 0
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/practice"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:border-slate-300"
          >
            <ArrowLeft size={14} />
            <span>Back to Practice Hub</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <ListChecks size={14} />
            <span>
              {quiz.skillName} • {quiz.totalQuestions} Questions
            </span>
          </span>
        </div>

        {isCompleted && (
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  Quiz Completed
                </p>
                <h1 className="mt-1 text-2xl font-bold text-slate-900">
                  Score: {quiz.correctCount ?? 0} / {quiz.totalQuestions} (
                  {quiz.scorePercentage ?? 0}%)
                </h1>
              </div>

              <Link
                to="/practice"
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Practice Another Subject
              </Link>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {quiz.questions.map((question, qIndex) => {
            const currentSelected = isCompleted
              ? question.selectedOptionKeys ?? []
              : selectedAnswers[question.id] ?? [];
            const isMulti = question.type === "MULTI_SELECT";

            return (
              <div
                key={question.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    Question {qIndex + 1} of {quiz.totalQuestions}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                    {question.difficulty}
                  </span>
                </div>

                <h2 className="mt-2 text-base font-semibold leading-relaxed text-slate-900">
                  {question.stem}
                </h2>

                <div className="mt-4 space-y-2.5">
                  {question.options.map((opt) => {
                    const isSelected = currentSelected.includes(opt.key);
                    const isCorrectOption =
                      isCompleted &&
                      (question.correctOptionKeys ?? []).includes(opt.key);

                    let optionStyle =
                      "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50";
                    if (isCompleted) {
                      if (isCorrectOption) {
                        optionStyle =
                          "border-emerald-300 bg-emerald-50 text-emerald-900";
                      } else if (isSelected && !isCorrectOption) {
                        optionStyle = "border-rose-300 bg-rose-50 text-rose-900";
                      } else {
                        optionStyle = "border-slate-200 bg-slate-50/50 text-slate-600";
                      }
                    } else if (isSelected) {
                      optionStyle = "border-blue-500 bg-blue-50 text-blue-950";
                    }

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={isCompleted}
                        onClick={() =>
                          handleToggleOption(question.id, opt.key, isMulti)
                        }
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${optionStyle}`}
                      >
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 text-xs font-bold">
                          {opt.key}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                        {isCompleted && isCorrectOption && (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {isCompleted && isSelected && !isCorrectOption && (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isCompleted && question.explanation && (
                  <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
                    <span className="font-semibold text-blue-900">Explanation: </span>
                    {question.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!isCompleted && (
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={optInToJourney}
                onChange={(e) => setOptInToJourney(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              <span>Record this quiz score into my Career Journey evidence</span>
            </label>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting || answeredCount === 0}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Grading...</span>
                </>
              ) : (
                <span>
                  Submit Quiz ({answeredCount}/{quiz.totalQuestions} answered)
                </span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizWorkspacePage;
