import { PlayerCard } from "@/components/squad/player-card";
import { getSquad } from "@/lib/api/football-data";

export default async function SquadPage() {
  const squad = await getSquad();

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
          First-team players.
        </p>
      </div>

      {squad.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {squad.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
          <p className="font-medium">
            Squad information is currently unavailable.
          </p>

          <p className="mt-2 text-sm text-white/40">
            Check back later for the latest Arsenal first-team squad.
          </p>
        </div>
      )}
    </section>
  );
}