import Image from "next/image";

import { Countdown } from "@/components/countdown";
import type { Match } from "@/lib/types";

type MatchHeroProps = {
  match: Match;
};

export function MatchHero({
  match,
}: MatchHeroProps) {
  if (
    match.status === "LIVE" ||
    match.status === "IN_PLAY" ||
    match.status === "PAUSED"
  ) {
    return <LiveHero match={match} />;
  }

  if (match.status === "FINISHED") {
    return <ResultHero match={match} />;
  }

  if (
    match.status === "POSTPONED" ||
    match.status === "CANCELED"
  ) {
    return <UnavailableHero match={match} />;
  }

  return <UpcomingHero match={match} />;
}

function UpcomingHero({
  match,
}: {
  match: Match;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-950 p-6 sm:p-8">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          {competitionName(
            match.competition
          )}
        </p>

        <p className="mt-2 text-sm text-white/60">
          {formatKickoff(
            match.utcKickoff
          )}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
        <TeamBlock team={match.home} />

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/40">
            VS
          </p>
        </div>

        <TeamBlock team={match.away} />
      </div>

      <Countdown
        utcKickoff={match.utcKickoff}
      />

      {match.venue ? (
        <p className="mt-5 text-center text-sm text-white/40">
          {match.venue}
        </p>
      ) : null}
    </section>
  );
}

function LiveHero({
  match,
}: {
  match: Match;
}) {
  return (
    <section className="rounded-2xl border border-red-500/30 bg-zinc-950 p-6 sm:p-8">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          {competitionName(
            match.competition
          )}
        </p>

        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-red-400">
            {match.status ===
            "PAUSED"
              ? "Half Time"
              : "Live"}
          </span>

          {match.minute !==
          undefined ? (
            <span className="text-sm font-semibold text-white/60">
              {match.minute}
              &apos;
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
        <TeamBlock team={match.home} />

        <div className="text-center">
          <div className="text-3xl font-bold tabular-nums sm:text-5xl">
            {match.score.home ?? 0}

            <span className="mx-2 text-white/30">
              -
            </span>

            {match.score.away ?? 0}
          </div>

          <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-red-400">
            {match.status ===
            "PAUSED"
              ? "Half Time"
              : "Live"}
          </p>
        </div>

        <TeamBlock team={match.away} />
      </div>

      {match.venue ? (
        <p className="mt-6 text-center text-sm text-white/40">
          {match.venue}
        </p>
      ) : null}
    </section>
  );
}

function ResultHero({
  match,
}: {
  match: Match;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-950 p-6 sm:p-8">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          {competitionName(
            match.competition
          )}
        </p>

        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
          Full Time
        </p>
      </div>

      <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
        <TeamBlock team={match.home} />

        <div className="text-center">
          <div className="text-3xl font-bold tabular-nums sm:text-5xl">
            {match.score.home ?? 0}

            <span className="mx-2 text-white/30">
              -
            </span>

            {match.score.away ?? 0}
          </div>

          {match.score.halfTime ? (
            <p className="mt-2 text-xs text-white/40">
              HT{" "}
              {
                match.score
                  .halfTime.home
              }
              -
              {
                match.score
                  .halfTime.away
              }
            </p>
          ) : null}
        </div>

        <TeamBlock team={match.away} />
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-white/50">
          {formatKickoff(
            match.utcKickoff
          )}
        </p>

        {match.venue ? (
          <p className="mt-1 text-sm text-white/40">
            {match.venue}
          </p>
        ) : null}
      </div>
    </section>
  );
}

function UnavailableHero({
  match,
}: {
  match: Match;
}) {
  const statusLabel =
    match.status === "POSTPONED"
      ? "Postponed"
      : "Canceled";

  return (
    <section className="rounded-2xl border border-amber-500/20 bg-zinc-950 p-6 sm:p-8">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          {competitionName(
            match.competition
          )}
        </p>

        <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
          {statusLabel}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
        <TeamBlock team={match.home} />

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/40">
            VS
          </p>
        </div>

        <TeamBlock team={match.away} />
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-white/50">
          Original kickoff:{" "}
          {formatKickoff(
            match.utcKickoff
          )}
        </p>

        {match.venue ? (
          <p className="mt-1 text-sm text-white/40">
            {match.venue}
          </p>
        ) : null}
      </div>
    </section>
  );
}

function TeamBlock({
  team,
}: {
  team: Match["home"];
}) {
  return (
    <div className="flex min-w-0 flex-col items-center text-center">
      <div className="relative h-16 w-16 sm:h-20 sm:w-20">
        <Image
          src={team.crestUrl}
          alt={`${team.name} crest`}
          fill
          sizes="80px"
          className="object-contain"
        />
      </div>

      <p className="mt-3 max-w-36 text-sm font-bold sm:text-base">
        {team.shortName}
      </p>

      <p className="mt-1 text-xs text-white/40">
        {team.tla}
      </p>
    </div>
  );
}

function formatKickoff(
  utcKickoff: string
): string {
  return new Intl.DateTimeFormat(
    "en-US",
    {
      dateStyle: "full",
      timeStyle: "short",
    }
  ).format(
    new Date(utcKickoff)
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