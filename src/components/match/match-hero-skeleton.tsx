import { Skeleton } from "@/components/ui/skeleton";

export function MatchHeroSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
      <div className="border-b border-white/10 px-6 py-4">
        <Skeleton className="h-4 w-24" />
      </div>

      <div className="px-6 py-10 sm:px-10">
        <div className="mb-8 flex flex-col items-center gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-40" />
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
          <div className="flex flex-col items-center gap-4">
            <Skeleton className="h-20 w-20 rounded-full sm:h-24 sm:w-24" />
            <Skeleton className="h-5 w-24" />
          </div>

          <Skeleton className="h-5 w-8" />

          <div className="flex flex-col items-center gap-4">
            <Skeleton className="h-20 w-20 rounded-full sm:h-24 sm:w-24" />
            <Skeleton className="h-5 w-24" />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
    </div>
  );
}