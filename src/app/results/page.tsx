import { MatchCard } from "@/components/match/match-card";
import { getRecentResults } from "@/lib/api/football-data";

export default async function ResultsPage() {
  const results = await getRecentResults();

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          Arsenal
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Results
        </h1>

        <p className="mt-2 text-sm text-white/50">
          Recent Arsenal results across all competitions.
        </p>
      </div>

      {results.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
          <p className="font-medium">
            No recent results are available right now.
          </p>

          <p className="mt-2 text-sm text-white/40">
            Completed Arsenal matches will appear here when results are
            available.
          </p>
        </div>
      )}
    </section>
  );
}