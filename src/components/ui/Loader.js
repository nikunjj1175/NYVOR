import { cn } from "@/utils/cn";

export default function Loader({ label = "Loading Nyvor", className }) {
  return (
    <div
      className={cn(
        "flex min-h-[40vh] flex-col items-center justify-center gap-4",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <div className="relative">
        <div className="loader-ring" />
        <span className="absolute inset-0 grid place-items-center font-serif text-lg text-gold-strong">
          N
        </span>
      </div>
      <p className="text-xs tracking-[0.24em] text-muted uppercase">{label}</p>
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={cn("skeleton rounded-xl", className)} />;
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-2xl border border-line bg-surface">
          <Skeleton className="aspect-[3/4] rounded-none" />
          <div className="space-y-2 p-4">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
}
