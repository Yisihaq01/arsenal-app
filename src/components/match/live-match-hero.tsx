"use client";

import { MatchHero } from "@/components/match/match-hero";
import { useLiveMatch } from "@/hooks/use-live-match";
import type { Match } from "@/lib/types";

type LiveMatchHeroProps = {
  initialMatch: Match;
  pollingEnabled: boolean;
};

export function LiveMatchHero({
  initialMatch,
  pollingEnabled,
}: LiveMatchHeroProps) {
  const {
    match,
    isPolling,
    error,
  } = useLiveMatch(
    initialMatch,
    pollingEnabled
  );

  return (
    <div className="space-y-3">
      <MatchHero match={match} />

      {isPolling ? (
        <div className="flex items-center justify-center gap-2 text-xs text-white/40">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />

          <span>
            Live updates every 15 seconds
          </span>
        </div>
      ) : null}

      {error ? (
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-center text-sm text-amber-300">
          {error}
        </div>
      ) : null}
    </div>
  );
}