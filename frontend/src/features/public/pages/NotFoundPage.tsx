import { ArrowLeft, Compass, Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
          <Compass className="h-7 w-7" />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-slate-400">
          404 • Page Not Found
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          This route doesn&apos;t exist
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          The page you requested may have moved or the URL may be mistyped. Head
          back to your workspace or the home page to continue.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/workspace"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go to Workspace</span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
