export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="h-48 w-full rounded-xl skeleton-shimmer" />
      <div className="mt-4 space-y-3">
        <div className="h-4 w-24 rounded-full skeleton-shimmer" />
        <div className="h-6 w-3/4 rounded-lg skeleton-shimmer" />
        <div className="h-4 w-full rounded-lg skeleton-shimmer" />
        <div className="h-4 w-2/3 rounded-lg skeleton-shimmer" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-12 rounded-xl skeleton-shimmer" />
          <div className="h-12 rounded-xl skeleton-shimmer" />
          <div className="h-12 rounded-xl skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
