import type { MatchStatus } from "@/lib/types";

export const LIVE_REVALIDATE_SECONDS = 15;
export const NORMAL_REVALIDATE_SECONDS = 300;

export const CACHE_TAGS = {
  fixtures: "arsenal-fixtures",
  results: "arsenal-results",
  table: "premier-league-table",
  squad: "arsenal-squad",
} as const;

export function matchCacheTag(
  matchId: number
): string {
  return `match-${matchId}`;
}

export function sportsDbEventCacheTag(
  eventId: string
): string {
  return `sportsdb-event-${eventId}`;
}

export function isLiveStatus(
  status: MatchStatus
): boolean {
  return (
    status === "LIVE" ||
    status === "IN_PLAY" ||
    status === "PAUSED"
  );
}

export function getRevalidateSeconds(
  isLive: boolean
): number {
  return isLive
    ? LIVE_REVALIDATE_SECONDS
    : NORMAL_REVALIDATE_SECONDS;
}

export function shouldUseLiveCache(
  status: MatchStatus,
  utcKickoff: string
): boolean {
  if (isLiveStatus(status)) {
    return true;
  }

  if (
    status === "FINISHED" ||
    status === "POSTPONED" ||
    status === "CANCELED"
  ) {
    return false;
  }

  const now = Date.now();

  const kickoff =
    new Date(utcKickoff).getTime();

  const tenMinutesBefore =
    kickoff - 10 * 60 * 1000;

  const threeHoursAfter =
    kickoff + 3 * 60 * 60 * 1000;

  return (
    now >= tenMinutesBefore &&
    now <= threeHoursAfter
  );
}