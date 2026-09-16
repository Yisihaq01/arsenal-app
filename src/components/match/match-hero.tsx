import Image from "next/image";

import type { Match } from "@/lib/types";

type MatchHeroProps = {
  match: Match;
};

export function MatchHero({ match }: MatchHeroProps) {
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

  return <UpcomingHero match={match} />;
}

function UpcomingHero({ match }: MatchHeroProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
      <div className="border-b border-white/10 bg-white/[0.03] px-6 py-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/50">
          Next Match
        </p>
      </div>

      <div className="px-6 py-10 sm:px-10">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold text-white/60">
            Premier League
          </p>

          <p className="mt-1 text-sm text-white/40">
            {formatKickoff(match.utcKickoff)}
          </p>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
          <TeamBlock team={match.home} />

          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-white/30">
              VS
            </span>
          </div>

          <TeamBlock team={match.away} />
        </div>

        {match.venue && (
          <div className="mt-8 text-center">
            <p className="text-sm text-white/40">{match.venue}</p>
          </div>
        )}
      </div>
    </section>
  );
}

function LiveHero({ match }: MatchHeroProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-red-500/20 bg-zinc-950">
      <div className="flex items-center justify-center gap-2 border-b border-white/10 bg-red-500/10 px-6 py-3">
        <span className="h-2 w-2 rounded-full bg-red-500" />

        <p className="text-sm font-bold uppercase tracking-widest text-red-400">
          Live {match.minute ? `${match.minute}'` : ""}
        </p>
      </div>

      <div className="px-6 py-10 sm:px-10">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
          <TeamBlock team={match.home} />

          <div className="text-center">
            <p className="text-4xl font-bold tracking-tight sm:text-5xl">
              {match.score.home ?? 0}
              <span className="px-2 text-white/30">–</span>
              {match.score.away ?? 0}
            </p>
          </div>

          <TeamBlock team={match.away} />
        </div>
      </div>
    </section>
  );
}

function ResultHero({ match }: MatchHeroProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
      <div className="border-b border-white/10 bg-white/[0.03] px-6 py-3 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/50">
          Full Time
        </p>
      </div>

      <div className="px-6 py-10 sm:px-10">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
          <TeamBlock team={match.home} />

          <div className="text-center">
            <p className="text-4xl font-bold tracking-tight sm:text-5xl">
              {match.score.home ?? 0}
              <span className="px-2 text-white/30">–</span>
              {match.score.away ?? 0}
            </p>
          </div>

          <TeamBlock team={match.away} />
        </div>
      </div>
    </section>
  );
}

function TeamBlock({ team }: { team: Match["home"] }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="relative h-20 w-20 sm:h-24 sm:w-24">
        <Image
          src={team.crestUrl}
          alt={`${team.name} crest`}
          fill
          className="object-contain"
          sizes="96px"
        />
      </div>

      <div>
        <p className="text-lg font-bold sm:text-xl">{team.shortName}</p>
        <p className="mt-1 text-xs font-medium tracking-widest text-white/40">
          {team.tla}
        </p>
      </div>
    </div>
  );
}

function formatKickoff(utcKickoff: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(utcKickoff));
}
