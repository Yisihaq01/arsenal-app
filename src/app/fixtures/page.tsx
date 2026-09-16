import { MatchCard } from "@/components/match/match-card";
import { MOCK_FIXTURES } from "@/lib/mock-data";

export default function FixturesPage() {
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

      <div className="grid gap-4 md:grid-cols-2">
        {MOCK_FIXTURES.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </section>
  );
}
