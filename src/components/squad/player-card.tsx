import type { Player } from "@/lib/types";

type PlayerCardProps = {
  player: Player;
};

export function PlayerCard({
  player,
}: PlayerCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-zinc-950 p-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
          {positionName(
            player.position
          )}
        </p>

        <h2 className="mt-2 text-lg font-bold">
          {player.name}
        </h2>

        {player.shirtNumber ? (
          <p className="mt-1 text-sm text-white/40">
            #{player.shirtNumber}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function positionName(
  position: Player["position"]
): string {
  const names: Record<
    Player["position"],
    string
  > = {
    GK: "Goalkeeper",
    DEF: "Defender",
    MID: "Midfielder",
    FWD: "Forward",
  };

  return names[position];
}