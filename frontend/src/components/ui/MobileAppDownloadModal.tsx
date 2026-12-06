import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Flame,
  Map,
  Mic,
  Smartphone,
  X,
} from "lucide-react";
import { MOBILE_APP_RELEASE_URL } from "../../shared/constants/appLinks";

interface MobileAppDownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileAppDownloadModal({
  open,
  onClose,
}: MobileAppDownloadModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-app-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-slate-950 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
              <Smartphone size={22} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                Android Companion App
              </p>
              <h2
                id="mobile-app-modal-title"
                className="text-lg font-bold tracking-tight"
              >
                CareerSaathi Mobile App
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          <p className="text-sm leading-6 text-slate-600">
            Carry your career companion everywhere—check your roadmaps, daily
            study tasks, streaks, and voice interviews right at your
            fingertips.
          </p>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-start gap-3">
              <Flame size={17} className="mt-0.5 shrink-0 text-amber-500" />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Daily Tasks &amp; Streak Tracking
                </p>
                <p className="text-xs text-slate-500">
                  Complete daily tasks and quick drills synced live with your
                  web workspace.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Map size={17} className="mt-0.5 shrink-0 text-blue-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Pocket Roadmap &amp; Milestones
                </p>
                <p className="text-xs text-slate-500">
                  View upcoming milestones, study hours, and progress on your
                  phone.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mic size={17} className="mt-0.5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Voice AI Mock Interviews
                </p>
                <p className="text-xs text-slate-500">
                  Practice spoken answers anytime with instant rubric feedback.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
            <span>
              Download the latest official release package from GitHub Releases.
            </span>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href={MOBILE_APP_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Download size={16} />
              <span>Download</span>
              <ExternalLink size={14} />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
