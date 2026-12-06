import { useState } from "react";
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Play,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import type { TaskResource } from "../types/daily-task.types";
import {
  extractYouTubeVideoId,
  isPdfResource,
  resolveResourceUrl,
} from "../utils/resourceUrl";

interface TaskResourcesListProps {
  resources?: TaskResource[];
  compact?: boolean;
}

function renderResourceIcon(type: string) {
  switch (type) {
    case "VIDEO":
      return <Video size={16} className="text-red-500" />;
    case "PDF":
    case "CHEATSHEET":
      return <FileText size={16} className="text-emerald-600" />;
    case "DOCUMENTATION":
    case "ARTICLE":
      return <BookOpen size={16} className="text-blue-500" />;
    case "COURSE":
      return <GraduationCap size={16} className="text-amber-500" />;
    default:
      return <Sparkles size={16} className="text-purple-500" />;
  }
}

const TaskResourcesList = ({ resources, compact = false }: TaskResourcesListProps) => {
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  if (!resources || resources.length === 0) {
    return null;
  }

  return (
    <div className={compact ? "mt-4 grid gap-3 lg:grid-cols-2" : "mt-3.5 space-y-2.5"}>
      {resources.map((resource, idx) => {
        const isPdf = isPdfResource(resource);
        const youtubeId = extractYouTubeVideoId(resource.url);
        const isPlayingInline = activeVideoIndex === idx && Boolean(youtubeId);
        const primaryUrl = resolveResourceUrl(resource.url);
        const downloadUrl = isPdf
          ? resolveResourceUrl(resource.url, { download: true })
          : undefined;

        return (
          <div
            key={`${resource.url}-${idx}`}
            className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs transition hover:border-blue-300"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50">
                  {renderResourceIcon(resource.type)}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {resource.provider}
                    </span>

                    {resource.isCareerSaathiOfficial && (
                      <span className="inline-flex items-center rounded-md border border-emerald-200/60 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                        CareerSaathi PDF
                      </span>
                    )}

                    {resource.isPartner && (
                      <span className="inline-flex items-center rounded-md border border-amber-200/60 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                        Verified Partner
                      </span>
                    )}

                    {resource.estimatedMinutes && (
                      <span className="text-[10px] text-slate-400">
                        • {resource.estimatedMinutes}m read/watch
                      </span>
                    )}
                  </div>

                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-semibold text-slate-800 transition hover:text-blue-600"
                  >
                    {resource.title}
                  </a>

                  {resource.description && (
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {resource.description}
                    </p>
                  )}

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {youtubeId && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideoIndex(isPlayingInline ? null : idx)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                      >
                        {isPlayingInline ? (
                          <>
                            <X size={12} />
                            <span>Hide Player</span>
                          </>
                        ) : (
                          <>
                            <Play size={12} />
                            <span>Play Video</span>
                          </>
                        )}
                      </button>
                    )}

                    {isPdf && downloadUrl && (
                      <a
                        href={downloadUrl}
                        download="careersaathi-demo-resource.pdf"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                      >
                        <Download size={12} />
                        <span>Download PDF</span>
                      </a>
                    )}

                    <a
                      href={primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      <ExternalLink size={12} />
                      <span>
                        {youtubeId
                          ? "Open YouTube"
                          : isPdf
                          ? "View PDF"
                          : "Open Resource"}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {isPlayingInline && youtubeId && (
              <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-slate-950">
                <div className="aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                    title={resource.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TaskResourcesList;
