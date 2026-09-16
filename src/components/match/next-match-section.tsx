import { MatchHero } from "@/components/match/match-hero";
import { getNextMatch } from "@/lib/api/football-data";

export async function NextMatchSection() {
  const match = await getNextMatch();

  if (!match) {
    return (
      <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
        <p className="text-white/60">
          No upcoming Arsenal fixture was found.
        </p>
      </div>
    );
  }

  return <MatchHero match={match} />;
}