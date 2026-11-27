import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  lines?: number;
  className?: string;
}

export function LoadingSkeleton({
  lines = 5,
  className,
}: LoadingSkeletonProps) {
  const widths = ["w-11/12", "w-full", "w-10/12", "w-9/12", "w-7/12"];

  return (
    <div className={cn("space-y-3 py-2", className)} aria-busy="true">
      <div className="flex items-center gap-2 text-xs text-purple-300">
        <span className="h-2 w-2 animate-ping rounded-full bg-purple-400" />
        <span>Refining tone, grammar & natural flow...</span>
      </div>
      <div className="space-y-2.5 pt-1">
        {Array.from({ length: lines }).map((_, idx) => (
          <div
            key={idx}
            className={cn(
              "h-3 animate-pulse rounded-md bg-white/[0.08]",
              widths[idx % widths.length],
            )}
          />
        ))}
      </div>
    </div>
  );
}
