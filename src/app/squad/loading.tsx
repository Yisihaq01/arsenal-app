export default function SquadLoading() {
    return (
      <section className="space-y-6">
        <div className="animate-pulse">
          <div className="h-4 w-20 rounded bg-white/10" />
  
          <div className="mt-3 h-10 w-32 rounded bg-white/10" />
  
          <div className="mt-3 h-4 w-40 rounded bg-white/10" />
        </div>
  
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({
            length: 9,
          }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-2xl border border-white/10 bg-zinc-950 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-white/10" />
  
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="h-5 w-32 rounded bg-white/10" />
  
                  <div className="h-4 w-20 rounded bg-white/10" />
                </div>
              </div>
  
              <div className="mt-5 h-4 w-24 rounded bg-white/10" />
            </div>
          ))}
        </div>
      </section>
    );
  }