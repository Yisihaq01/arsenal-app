export default function FixturesLoading() {
    return (
      <section className="space-y-6">
        <PageHeaderSkeleton />
  
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({
            length: 6,
          }).map((_, index) => (
            <MatchCardSkeleton
              key={index}
            />
          ))}
        </div>
      </section>
    );
  }
  
  function PageHeaderSkeleton() {
    return (
      <div className="animate-pulse">
        <div className="h-4 w-20 rounded bg-white/10" />
  
        <div className="mt-3 h-10 w-40 rounded bg-white/10" />
  
        <div className="mt-3 h-4 w-72 max-w-full rounded bg-white/10" />
      </div>
    );
  }
  
  function MatchCardSkeleton() {
    return (
      <div className="animate-pulse rounded-2xl border border-white/10 bg-zinc-950 p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="h-3 w-24 rounded bg-white/10" />
            <div className="h-4 w-32 rounded bg-white/10" />
          </div>
  
          <div className="h-7 w-12 rounded-full bg-white/10" />
        </div>
  
        <div className="mt-6 space-y-4">
          <TeamSkeleton />
          <TeamSkeleton />
        </div>
      </div>
    );
  }
  
  function TeamSkeleton() {
    return (
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-white/10" />
          <div className="h-4 w-28 rounded bg-white/10" />
        </div>
  
        <div className="h-6 w-5 rounded bg-white/10" />
      </div>
    );
  }