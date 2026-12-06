export function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900" />
        <p className="text-xs font-medium text-slate-500">Loading view...</p>
      </div>
    </div>
  );
}
