export default function Loading() {
  return (
    <div className="animate-pulse space-y-6" role="status" aria-label="Loading">
      <div className="space-y-2">
        <div className="h-8 w-56 rounded-control bg-line" />
        <div className="h-4 w-80 max-w-full rounded-control bg-line" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-36 rounded-card bg-line" />
        <div className="h-36 rounded-card bg-line" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="h-56 rounded-card bg-line" />
        <div className="h-56 rounded-card bg-line" />
        <div className="h-56 rounded-card bg-line" />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
