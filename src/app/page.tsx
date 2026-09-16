import { MatchHero } from "@/components/match/match-hero";
import { MOCK_MATCH } from "@/lib/mock-data";

export default function HomePage() {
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

      <MatchHero match={MOCK_MATCH} />
    </section>
  );
}