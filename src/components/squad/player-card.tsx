import type { Player } from "@/lib/types";

type PlayerCardProps = {
  player: Player;
};

export function PlayerCard({ player }: PlayerCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-zinc-950 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
            {positionName(player.position)}
          </p>

          <h2 className="mt-2 text-lg font-bold">
            {player.name}
          </h2>

          {player.shirtNumber && (
            <p className="mt-1 text-sm text-white/40">
              #{player.shirtNumber}
            </p>
          )}
        </div>

        <StatusBadge status={player.status} />
      </div>
    </article>
  );
}

function StatusBadge({
  status,
}: {
  status: Player["status"];
}) {
  if (!status || status === "AVAILABLE") {
    return (
      <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-white/50">
        Available
      </span>
    );
  }

  if (status === "INJURED") {
    return (
      <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
        Injured
      </span>
    );
  }

  return (
    <span className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1 text-xs font-medium text-yellow-300">
      Suspended
    </span>
  );
}

function positionName(position: Player["position"]) {
  const names: Record<Player["position"], string> = {
    GK: "Goalkeeper",
    DEF: "Defender",
    MID: "Midfielder",
    FWD: "Forward",
  };

  return names[position];
}