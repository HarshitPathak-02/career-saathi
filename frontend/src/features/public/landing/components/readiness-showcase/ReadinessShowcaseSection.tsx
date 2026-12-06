import {
  Award,
  CheckCircle2,
  Lock,
  Mic,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const MOCK_BATTERY_SLOTS = [
  {
    slot: "Mock #1",
    title: "Core Architecture / GS & Governance",
    status: "Completed",
    score: "84%",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    completed: true,
  },
  {
    slot: "Mock #2",
    title: "Problem Solving / Ethics & Situational",
    status: "In Progress",
    score: "Live AI Follow-ups",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    completed: false,
  },
  {
    slot: "Mock #3",
    title: "Comprehensive Role / DAF / SSB Panel",
    status: "Unlocks Next",
    score: "Final Readiness",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    completed: false,
  },
];

const SUPPORTED_TRACKS = [
  "Node.js Backend Developer",
  "React Frontend Developer",
  "Data Analyst",
  "UI/UX Designer",
  "Digital Marketing Specialist",
  "UPSC CSE Aspirant",
  "SSC CGL Aspirant",
  "CDS Aspirant",
];

const ReadinessShowcaseSection = () => {
  return (
    <section
      id="readiness"
      className="relative overflow-hidden bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-6 xl:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Award size={16} />
              Mock Interviews &amp; Readiness
            </span>

            <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Prove your readiness with{" "}
              <span className="text-blue-600">
                AI mock interviews &amp; real rubrics.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Completing a roadmap is only half the journey. CareerSaathi tests
              how well you explain concepts under pressure through a structured
              3-interview readiness battery, dynamic AI follow-up questions,
              and external mock score tracking.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={19}
                  className="mt-1 shrink-0 text-blue-600"
                />
                <p className="text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-slate-950">
                    Voice &amp; text AI interviews:
                  </span>{" "}
                  Speak or type answers to realistic scenario questions and get
                  probing follow-ups scored on conceptual depth and clarity.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={19}
                  className="mt-1 shrink-0 text-blue-600"
                />
                <p className="text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-slate-950">
                    Domain-aware interview panels:
                  </span>{" "}
                  Tailored for Software Engineering, Data/Design/Marketing,
                  UPSC Personality Tests, CDS SSB interviews, and SSC readiness.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <RefreshCw
                  size={19}
                  className="mt-1 shrink-0 text-blue-600"
                />
                <p className="text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-slate-950">
                    Adaptive remediation if not ready yet:
                  </span>{" "}
                  If your readiness evaluation spots weak areas, CareerSaathi
                  generates a targeted follow-up roadmap automatically.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Supported Career &amp; Competitive Exam Tracks
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUPPORTED_TRACKS.map((track) => (
                  <span
                    key={track}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs"
                  >
                    {track}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Preview Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                  Official Readiness Battery
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-950">
                  3-Stage AI Mock Evaluation
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Sparkles size={13} />
                Rubric Verified
              </span>
            </div>

            <div className="mt-6 space-y-3.5">
              {MOCK_BATTERY_SLOTS.map((item, idx) => (
                <div
                  key={item.slot}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        item.completed
                          ? "border-emerald-200 bg-emerald-50 text-emerald-600"
                          : idx === 1
                          ? "border-blue-200 bg-blue-50 text-blue-600"
                          : "border-slate-200 bg-white text-slate-400"
                      }`}
                    >
                      {item.completed ? (
                        <CheckCircle2 size={18} />
                      ) : idx === 1 ? (
                        <Mic size={18} />
                      ) : (
                        <Lock size={16} />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        {item.slot}
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        {item.title}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${item.badgeClass}`}
                  >
                    {item.score}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
              <div>
                <p className="text-xs font-semibold text-blue-800">
                  Plus Coding Lab &amp; Subject MCQ Quizzes
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Practice coding challenges or PYQ quizzes anytime before your
                  mock battery.
                </p>
              </div>
              <Link
                to="/register"
                className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                Try Free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReadinessShowcaseSection;
