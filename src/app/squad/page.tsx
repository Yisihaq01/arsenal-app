import { PlayerCard } from "@/components/squad/player-card";
import { MOCK_SQUAD } from "@/lib/mock-data";

export default function SquadPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          Arsenal
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Squad
        </h1>

        <p className="mt-2 text-sm text-white/50">
          First-team players and current availability.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MOCK_SQUAD.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </section>
  );
}