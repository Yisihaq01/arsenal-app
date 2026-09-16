import Image from "next/image";

import type { Match } from "@/lib/types";

type MatchCardProps = {
  match: Match;
};

export function MatchCard({ match }: MatchCardProps) {
  const isFinished = match.status === "FINISHED";

  return (
    <article className="rounded-2xl border border-white/10 bg-zinc-950 p-5 transition-colors hover:border-white/20">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
            {competitionName(match.competition)}
          </p>

          <p className="mt-1 text-sm text-white/60">
            {formatMatchDate(match.utcKickoff)}
          </p>
        </div>

        <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-white/50">
          {isFinished ? "FT" : "Upcoming"}
        </span>
      </div>

      <div className="space-y-4">
        <TeamRow
          team={match.home}
          score={isFinished ? match.score.home : null}
        />

        <TeamRow
          team={match.away}
          score={isFinished ? match.score.away : null}
        />
      </div>

      {match.venue && (
        <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/40">
          {match.venue}
        </p>
      )}
    </article>
  );
}

function TeamRow({
  team,
  score,
}: {
  team: Match["home"];
  score: number | null;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-9 w-9 shrink-0">
        <Image
          src={team.crestUrl}
          alt={`${team.name} crest`}
          fill
          className="object-contain"
          sizes="36px"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{team.shortName}</p>
        <p className="text-xs text-white/40">{team.tla}</p>
      </div>

      {score !== null && (
        <span className="text-xl font-bold tabular-nums">{score}</span>
      )}
    </div>
  );
}

function competitionName(competition: Match["competition"]) {
  const names: Record<Match["competition"], string> = {
    PL: "Premier League",
    FAC: "FA Cup",
    CL: "Champions League",
    EL: "Europa League",
    EFL: "EFL Cup",
  };

  return names[competition];
}

function formatMatchDate(utcKickoff: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(utcKickoff));
}