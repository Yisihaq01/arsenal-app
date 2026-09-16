import { MatchHero } from "@/components/match/match-hero";
import { getNextMatch } from "@/lib/api/football-data";

export default async function HomePage() {
  const match = await getNextMatch();

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          Arsenal
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Match Center
        </h1>
      </div>

      {match ? (
        <MatchHero match={match} />
      ) : (
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
          <p className="text-white/60">
            No upcoming Arsenal fixture was found.
          </p>
        </div>
      )}
    </section>
  );
}