export default function TableLoading() {
    return (
      <section className="space-y-6">
        <div className="animate-pulse">
          <div className="h-4 w-28 rounded bg-white/10" />
  
          <div className="mt-3 h-10 w-28 rounded bg-white/10" />
  
          <div className="mt-3 h-4 w-48 rounded bg-white/10" />
        </div>
  
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
          <div className="grid grid-cols-[48px_1fr_48px_48px] gap-3 border-b border-white/10 px-4 py-4">
            <div className="h-4 rounded bg-white/10" />
            <div className="h-4 w-16 rounded bg-white/10" />
            <div className="h-4 rounded bg-white/10" />
            <div className="h-4 rounded bg-white/10" />
          </div>
  
          <div className="divide-y divide-white/10">
            {Array.from({
              length: 10,
            }).map((_, index) => (
              <div
                key={index}
                className="grid animate-pulse grid-cols-[48px_1fr_48px_48px] items-center gap-3 px-4 py-4"
              >
                <div className="h-4 w-5 rounded bg-white/10" />
  
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-white/10" />
  
                  <div className="space-y-2">
                    <div className="h-4 w-28 rounded bg-white/10" />
  
                    <div className="h-3 w-10 rounded bg-white/10" />
                  </div>
                </div>
  
                <div className="h-4 w-5 justify-self-center rounded bg-white/10" />
  
                <div className="h-4 w-5 justify-self-center rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }