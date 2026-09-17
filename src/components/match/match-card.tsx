import Image from "next/image";
import Link from "next/link";

import type { Match } from "@/lib/types";

type MatchCardProps = {
  match: Match;
};

export function MatchCard({
  match,
}: MatchCardProps) {
  const isFinished =
    match.status === "FINISHED";

  return (
    <Link
      href={`/match/${match.id}`}
      className="block"
    >
      <article className="rounded-2xl border border-white/10 bg-zinc-950 p-5 transition-colors hover:border-white/20 hover:bg-zinc-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">
              {competitionName(
                match.competition
              )}
            </p>

            <p className="mt-1 text-sm text-white/60">
              {formatMatchDate(
                match.utcKickoff
              )}
            </p>
          </div>

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/60">
            {isFinished
              ? "FT"
              : statusLabel(match.status)}
          </span>
        </div>

        <div className="mt-6 space-y-4">
          <TeamRow
            name={match.home.shortName}
            crestUrl={match.home.crestUrl}
            score={
              isFinished
                ? match.score.home
                : null
            }
          />

          <TeamRow
            name={match.away.shortName}
            crestUrl={match.away.crestUrl}
            score={
              isFinished
                ? match.score.away
                : null
            }
          />
        </div>

        {match.venue ? (
          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-xs text-white/40">
              {match.venue}
            </p>
          </div>
        ) : null}
      </article>
    </Link>
  );
}

type TeamRowProps = {
  name: string;
  crestUrl: string;
  score: number | null;
};

function TeamRow({
  name,
  crestUrl,
  score,
}: TeamRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative h-9 w-9 shrink-0">
          <Image
            src={crestUrl}
            alt={`${name} crest`}
            fill
            className="object-contain"
            sizes="36px"
          />
        </div>

        <p className="truncate font-semibold">
          {name}
        </p>
      </div>

      {score !== null ? (
        <span className="text-xl font-bold">
          {score}
        </span>
      ) : null}
    </div>
  );
}

function competitionName(
  competition: Match["competition"]
): string {
  switch (competition) {
    case "PL":
      return "Premier League";

    case "FAC":
      return "FA Cup";

    case "CL":
      return "Champions League";

    case "EL":
      return "Europa League";

    case "EFL":
      return "EFL Cup";
  }
}

function statusLabel(
  status: Match["status"]
): string {
  switch (status) {
    case "SCHEDULED":
      return "Upcoming";

    case "LIVE":
    case "IN_PLAY":
      return "Live";

    case "PAUSED":
      return "Half Time";

    case "FINISHED":
      return "FT";

    case "POSTPONED":
      return "Postponed";

    case "CANCELED":
      return "Canceled";
  }
}

function formatMatchDate(
  utcKickoff: string
): string {
  return new Intl.DateTimeFormat(
    "en-US",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(new Date(utcKickoff));
}
