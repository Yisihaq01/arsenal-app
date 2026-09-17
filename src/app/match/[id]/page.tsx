import { notFound } from "next/navigation";

import { MatchHero } from "@/components/match/match-hero";
import { getMatchById } from "@/lib/api/football-data";
import {
  getSportsDbMatchDetails,
  mapSportsDbTimelineToMatchEvents,
} from "@/lib/api/thesportsdb";
import { shouldUseLiveCache } from "@/lib/cache";

type MatchPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MatchPage({
  params,
}: MatchPageProps) {
  const { id } = await params;

  const matchId = Number(id);

  if (!Number.isFinite(matchId)) {
    notFound();
  }

  const match =
    await getMatchById(matchId);

  if (!match) {
    notFound();
  }

  const useLiveCache =
    shouldUseLiveCache(
      match.status,
      match.utcKickoff
    );

  const sportsDbDetails =
    await getSportsDbMatchDetails(
      match.home.name,
      match.away.name,
      match.utcKickoff,
      useLiveCache
    );

  const events =
    sportsDbDetails
      ? mapSportsDbTimelineToMatchEvents(
          sportsDbDetails.timeline
        )
      : [];

  const homeStartingXI =
    sportsDbDetails?.lineup.filter(
      (player) =>
        player.strHome === "Yes" &&
        player.strSubstitute === "No"
    ) ?? [];

  const awayStartingXI =
    sportsDbDetails?.lineup.filter(
      (player) =>
        player.strHome === "No" &&
        player.strSubstitute === "No"
    ) ?? [];

  const homeSubstitutes =
    sportsDbDetails?.lineup.filter(
      (player) =>
        player.strHome === "Yes" &&
        player.strSubstitute === "Yes"
    ) ?? [];

  const awaySubstitutes =
    sportsDbDetails?.lineup.filter(
      (player) =>
        player.strHome === "No" &&
        player.strSubstitute === "Yes"
    ) ?? [];

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          Match
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Match Details
        </h1>
      </div>

      <MatchHero match={match} />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-zinc-950 p-6">
          <h2 className="text-xl font-bold">
            Match Timeline
          </h2>

          <p className="mt-1 text-sm text-white/50">
            Goals, cards, and substitutions.
          </p>

          {events.length > 0 ? (
            <div className="mt-6 space-y-3">
              {events.map(
                (event, index) => (
                  <div
                    key={`${event.minute}-${event.player}-${index}`}
                    className="flex items-start gap-4 rounded-xl border border-white/10 bg-black/30 p-4"
                  >
                    <div className="min-w-12 text-sm font-bold text-white/50">
                      {event.minute}
                      &apos;
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">
                        {event.player}
                      </p>

                      <p className="mt-1 text-sm text-white/50">
                        {formatEventType(
                          event.type
                        )}

                        {event.assist
                          ? ` • Assist: ${event.assist}`
                          : ""}
                      </p>

                      <p className="mt-1 text-xs uppercase tracking-wider text-white/30">
                        {event.team ===
                        "HOME"
                          ? match.home
                              .shortName
                          : match.away
                              .shortName}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-white/10 bg-black/30 p-6 text-center">
              <p className="text-sm text-white/50">
                No match events are available yet.
              </p>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-white/10 bg-zinc-950 p-6">
          <h2 className="text-xl font-bold">
            Match Information
          </h2>

          <div className="mt-6 space-y-4 text-sm">
            <InfoRow
              label="Home"
              value={
                match.home.name
              }
            />

            <InfoRow
              label="Away"
              value={
                match.away.name
              }
            />

            <InfoRow
              label="Kickoff"
              value={formatKickoff(
                match.utcKickoff
              )}
            />

            <InfoRow
              label="Venue"
              value={
                sportsDbDetails
                  ?.event
                  .strVenue ||
                match.venue ||
                "Not available"
              }
            />

            <InfoRow
              label="Competition"
              value={competitionName(
                match.competition
              )}
            />

            <InfoRow
              label="Status"
              value={formatStatus(
                match.status
              )}
            />

            <InfoRow
              label="Cache Mode"
              value={
                useLiveCache
                  ? "Fast — 15 seconds"
                  : "Normal — 5 minutes"
              }
            />
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-white/10 bg-zinc-950 p-6">
        <div>
          <h2 className="text-xl font-bold">
            Lineups
          </h2>

          <p className="mt-1 text-sm text-white/50">
            Starting XI and substitutes.
          </p>
        </div>

        {homeStartingXI.length >
          0 ||
        awayStartingXI.length >
          0 ? (
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <TeamLineup
              teamName={
                match.home
                  .shortName
              }
              starters={
                homeStartingXI
              }
              substitutes={
                homeSubstitutes
              }
            />

            <TeamLineup
              teamName={
                match.away
                  .shortName
              }
              starters={
                awayStartingXI
              }
              substitutes={
                awaySubstitutes
              }
            />
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-white/10 bg-black/30 p-6 text-center">
            <p className="text-sm text-white/50">
              Lineups are not available yet.
            </p>
          </div>
        )}
      </section>

      {sportsDbDetails?.stats &&
      sportsDbDetails.stats
        .length > 0 ? (
        <section className="rounded-2xl border border-white/10 bg-zinc-950 p-6">
          <h2 className="text-xl font-bold">
            Match Statistics
          </h2>

          <div className="mt-6 space-y-3">
            {sportsDbDetails.stats.map(
              (stat) => (
                <div
                  key={
                    stat.idStatistic
                  }
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-xl border border-white/10 bg-black/30 p-4"
                >
                  <p className="text-right font-semibold">
                    {stat.intHome ??
                      "-"}
                  </p>

                  <p className="text-center text-sm text-white/50">
                    {stat.strStat}
                  </p>

                  <p className="font-semibold">
                    {stat.intAway ??
                      "-"}
                  </p>
                </div>
              )
            )}
          </div>
        </section>
      ) : null}
    </section>
  );
}

type TeamLineupProps = {
  teamName: string;

  starters: {
    idLineup: string;
    strPlayer: string;
    strPosition:
      | string
      | null;
    intSquadNumber:
      | string
      | null;
  }[];

  substitutes: {
    idLineup: string;
    strPlayer: string;
    strPosition:
      | string
      | null;
    intSquadNumber:
      | string
      | null;
  }[];
};

function TeamLineup({
  teamName,
  starters,
  substitutes,
}: TeamLineupProps) {
  return (
    <div>
      <h3 className="text-lg font-bold">
        {teamName}
      </h3>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
          Starting XI
        </p>

        <div className="mt-3 space-y-2">
          {starters.map(
            (player) => (
              <LineupPlayer
                key={
                  player.idLineup
                }
                number={
                  player.intSquadNumber
                }
                name={
                  player.strPlayer
                }
                position={
                  player.strPosition
                }
              />
            )
          )}
        </div>
      </div>

      {substitutes.length >
      0 ? (
        <div className="mt-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
            Substitutes
          </p>

          <div className="mt-3 space-y-2">
            {substitutes.map(
              (player) => (
                <LineupPlayer
                  key={
                    player.idLineup
                  }
                  number={
                    player.intSquadNumber
                  }
                  name={
                    player.strPlayer
                  }
                  position={
                    player.strPosition
                  }
                />
              )
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

type LineupPlayerProps = {
  number:
    | string
    | null;
  name: string;
  position:
    | string
    | null;
};

function LineupPlayer({
  number,
  name,
  position,
}: LineupPlayerProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="w-6 shrink-0 text-sm font-bold text-white/40">
          {number ?? "-"}
        </span>

        <span className="truncate font-medium">
          {name}
        </span>
      </div>

      <span className="ml-4 text-xs text-white/40">
        {position ?? ""}
      </span>
    </div>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
      <span className="text-white/40">
        {label}
      </span>

      <span className="text-right font-medium">
        {value}
      </span>
    </div>
  );
}

function formatEventType(
  type:
    | "GOAL"
    | "OWN_GOAL"
    | "PENALTY"
    | "YELLOW"
    | "RED"
    | "SUB"
): string {
  switch (type) {
    case "GOAL":
      return "Goal";

    case "OWN_GOAL":
      return "Own Goal";

    case "PENALTY":
      return "Penalty Goal";

    case "YELLOW":
      return "Yellow Card";

    case "RED":
      return "Red Card";

    case "SUB":
      return "Substitution";
  }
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
    new Date(
      utcKickoff
    )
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

function formatStatus(
  status:
    | "SCHEDULED"
    | "LIVE"
    | "IN_PLAY"
    | "PAUSED"
    | "FINISHED"
    | "POSTPONED"
    | "CANCELED"
): string {
  switch (status) {
    case "SCHEDULED":
      return "Scheduled";

    case "LIVE":
    case "IN_PLAY":
      return "Live";

    case "PAUSED":
      return "Half Time";

    case "FINISHED":
      return "Full Time";

    case "POSTPONED":
      return "Postponed";

    case "CANCELED":
      return "Canceled";
  }
}
