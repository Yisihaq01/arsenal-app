import Link from "next/link";

import { getNextMatch } from "@/lib/api/football-data";

export const dynamic = "force-dynamic";

export default async function WidgetPage() {
  const match = await getNextMatch();

  if (!match) {
    return (
      <section className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-zinc-950 p-6 text-center">
          <p className="text-sm text-white/50">
            No upcoming Arsenal match found.
          </p>

          <Link
            href="/"
            className="mt-4 inline-block text-sm font-medium text-red-400 hover:text-red-300"
          >
            Open full app
          </Link>
        </div>
      </section>
    );
  }

  const kickoff = new Intl.DateTimeFormat(
    "en-US",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(
    new Date(match.utcKickoff)
  );

  const hasScore =
    match.score.home !== null &&
    match.score.away !== null;

  const isLive =
    match.status === "LIVE" ||
    match.status === "IN_PLAY" ||
    match.status === "PAUSED";

  return (
    <section className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-zinc-950 p-5 shadow-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
              Arsenal Match Center
            </p>

            <p className="mt-1 text-sm text-white/60">
              {competitionName(
                match.competition
              )}
            </p>
          </div>

          {isLive ? (
            <span className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
              Live
            </span>
          ) : null}
        </div>

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="text-center">
            <p className="font-bold">
              {match.home.shortName}
            </p>

            <p className="mt-1 text-xs text-white/40">
              Home
            </p>
          </div>

          <div className="text-center">
            {hasScore ? (
              <p className="text-3xl font-bold tracking-tight">
                {match.score.home}
                <span className="mx-2 text-white/30">
                  –
                </span>
                {match.score.away}
              </p>
            ) : (
              <p className="text-lg font-bold text-white/50">
                vs
              </p>
            )}
          </div>

          <div className="text-center">
            <p className="font-bold">
              {match.away.shortName}
            </p>

            <p className="mt-1 text-xs text-white/40">
              Away
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-white/10 pt-4 text-center">
          <p className="text-sm font-medium">
            {kickoff}
          </p>

          {match.venue ? (
            <p className="mt-1 text-xs text-white/40">
              {match.venue}
            </p>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-center gap-4">
          <Link
            href={`/match/${match.id}`}
            className="text-sm font-medium text-white/70 hover:text-white"
          >
            Match details
          </Link>

          <span className="text-white/20">
            •
          </span>

          <Link
            href="/"
            className="text-sm font-medium text-red-400 hover:text-red-300"
          >
            Open full app
          </Link>
        </div>
      </div>
    </section>
  );
}

function competitionName(
  competition:
    | "PL"
    | "FAC"
    | "CL"
    | "EL"
    | "EFL"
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