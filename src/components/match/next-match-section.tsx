import { MatchHero } from "@/components/match/match-hero";

import {
  getHeadToHead,
  getNextMatch,
} from "@/lib/api/football-data";

import type {
  HeadToHeadMatch,
} from "@/lib/api/football-data";

export async function NextMatchSection() {
  const match =
    await getNextMatch();

  if (!match) {
    return (
      <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
        <p className="text-white/60">
          No upcoming Arsenal fixture was found.
        </p>
      </div>
    );
  }

  let meetings:
    HeadToHeadMatch[] = [];

  try {
    meetings =
      await getHeadToHead(
        match.id
      );
  } catch (error) {
    console.error(
      "Unable to load head-to-head meetings:",
      error
    );
  }

  return (
    <div className="space-y-4">
      <MatchHero
        match={match}
      />

      {meetings.length > 0 ? (
        <HeadToHeadStrip
          meetings={meetings}
        />
      ) : null}
    </div>
  );
}

function HeadToHeadStrip({
  meetings,
}: {
  meetings:
    HeadToHeadMatch[];
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
            Head to Head
          </p>

          <h2 className="mt-1 text-sm font-semibold">
            Last 5 meetings
          </h2>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <div className="grid min-w-[700px] grid-cols-5 gap-3">
          {meetings.map(
            (meeting) => (
              <MeetingCard
                key={
                  meeting.id
                }
                meeting={
                  meeting
                }
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}

function MeetingCard({
  meeting,
}: {
  meeting:
    HeadToHeadMatch;
}) {
  const date =
    new Intl.DateTimeFormat(
      "en-US",
      {
        month: "short",
        day: "numeric",
        year: "2-digit",
      }
    ).format(
      new Date(
        meeting.utcKickoff
      )
    );

  return (
    <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-4 text-center">
      <p className="text-[11px] text-white/40">
        {date}
      </p>

      <p className="mt-3 truncate text-xs font-medium">
        {meeting.home.shortName}
      </p>

      <div className="my-2 text-lg font-bold">
        {meeting.score.home ??
          "-"}
        <span className="mx-2 text-white/30">
          –
        </span>
        {meeting.score.away ??
          "-"}
      </div>

      <p className="truncate text-xs font-medium">
        {meeting.away.shortName}
      </p>

      <p className="mt-3 truncate text-[10px] uppercase tracking-wider text-white/30">
        {meeting.competition}
      </p>
    </div>
  );
}