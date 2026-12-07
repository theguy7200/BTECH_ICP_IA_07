export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-[26px] border border-[#7657F6]/10 bg-white p-4 shadow-[0_12px_36px_-14px_rgba(23,21,45,0.06)]">
      <div className="h-48 w-full rounded-[18px] skeleton-shimmer" />
      <div className="mt-4 space-y-3">
        <div className="h-4 w-24 rounded-full skeleton-shimmer" />
        <div className="h-6 w-3/4 rounded-xl skeleton-shimmer" />
        <div className="h-4 w-full rounded-xl skeleton-shimmer" />
        <div className="h-4 w-2/3 rounded-xl skeleton-shimmer" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-12 rounded-2xl skeleton-shimmer" />
          <div className="h-12 rounded-2xl skeleton-shimmer" />
          <div className="h-12 rounded-2xl skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
