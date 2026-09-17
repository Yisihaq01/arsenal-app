import { revalidateTag } from "next/cache";

import {
  CACHE_TAGS,
  matchCacheTag,
  sportsDbEventCacheTag,
} from "@/lib/cache";

import type { Competition } from "@/lib/types";

export function invalidateFinishedMatch(
  matchId: number,
  competition: Competition,
  sportsDbEventId?: string
): void {
  // Refresh the individual football-data match.
  revalidateTag(
    matchCacheTag(matchId),
    { expire: 0 }
  );

  // Refresh TheSportsDB data for the same event.
  if (sportsDbEventId) {
    revalidateTag(
      sportsDbEventCacheTag(sportsDbEventId),
      { expire: 0 }
    );
  }

  // A completed match should disappear from fixtures
  // and appear in recent results.
  revalidateTag(
    CACHE_TAGS.fixtures,
    { expire: 0 }
  );

  revalidateTag(
    CACHE_TAGS.results,
    { expire: 0 }
  );

  // Premier League matches can change the standings.
  if (competition === "PL") {
    revalidateTag(
      CACHE_TAGS.table,
      { expire: 0 }
    );
  }
}