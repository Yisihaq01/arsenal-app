import { MatchCard } from "@/components/match/match-card";
import { MOCK_RESULTS } from "@/lib/mock-data";

export default function ResultsPage() {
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

      <div className="grid gap-4 md:grid-cols-2">
        {MOCK_RESULTS.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </section>
  );
}