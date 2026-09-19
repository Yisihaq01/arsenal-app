import { MatchCard } from "@/components/match/match-card";
import { getUpcomingFixtures } from "@/lib/api/football-data";

export default async function FixturesPage() {
  const fixtures = await getUpcomingFixtures();

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          Arsenal
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Fixtures
        </h1>

        <p className="mt-2 text-sm text-white/50">
          Upcoming Arsenal matches across all competitions.
        </p>
      </div>

      {fixtures.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {fixtures.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
          <p className="font-medium">
            No upcoming fixtures are available right now.
          </p>

          <p className="mt-2 text-sm text-white/40">
            Check back later for Arsenal&apos;s next scheduled matches.
          </p>
        </div>
      )}
    </section>
  );
}