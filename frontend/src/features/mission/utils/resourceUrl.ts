import type { TaskResource } from "../types/daily-task.types";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

export function resolveResourceUrl(
  rawUrl: string,
  options?: { download?: boolean }
): string {
  let resolved = rawUrl;

  if (rawUrl.startsWith("/") && API_BASE_URL) {
    resolved = `${API_BASE_URL}${rawUrl}`;
  }

  if (options?.download) {
    const separator = resolved.includes("?") ? "&" : "?";
    if (!resolved.includes("download=")) {
      resolved = `${resolved}${separator}download=1`;
    }
  }

  return resolved;
}

export function isPdfResource(resource: TaskResource): boolean {
  return (
    resource.type === "PDF" ||
    resource.type === "CHEATSHEET" ||
    resource.url.toLowerCase().includes(".pdf")
  );
}

export function extractYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) {
      const videoId = parsed.searchParams.get("v");
      return videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId) ? videoId : null;
    }
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      return id && /^[a-zA-Z0-9_-]{6,20}$/.test(id) ? id : null;
    }
  } catch {
    return null;
  }
  return null;
}
