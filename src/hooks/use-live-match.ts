"use client";

import { useEffect, useState } from "react";

import type { Match } from "@/lib/types";

const LIVE_POLL_INTERVAL_MS = 15_000;

type UseLiveMatchResult = {
  match: Match;
  isPolling: boolean;
  error: string | null;
};

function isTerminalStatus(
  status: Match["status"]
): boolean {
  return (
    status === "FINISHED" ||
    status === "POSTPONED" ||
    status === "CANCELED"
  );
}

export function useLiveMatch(
  initialMatch: Match,
  enabled: boolean
): UseLiveMatchResult {
  const [match, setMatch] =
    useState<Match>(initialMatch);

  const [error, setError] =
    useState<string | null>(null);

  const [isPolling, setIsPolling] =
    useState(false);

  useEffect(() => {
    setMatch(initialMatch);
  }, [initialMatch]);

  useEffect(() => {
    if (
      !enabled ||
      isTerminalStatus(
        initialMatch.status
      )
    ) {
      setIsPolling(false);
      return;
    }

    let cancelled = false;
    let timeoutId:
      | number
      | undefined;

    setIsPolling(true);

    async function refreshMatch() {
      try {
        const response = await fetch(
          `/api/match/${initialMatch.id}`,
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            `Live match request failed: ${response.status}`
          );
        }

        const updatedMatch =
          (await response.json()) as Match;

        if (cancelled) {
          return;
        }

        setMatch(updatedMatch);
        setError(null);

        if (
          isTerminalStatus(
            updatedMatch.status
          )
        ) {
          setIsPolling(false);
          return;
        }
      } catch (error) {
        if (cancelled) {
          return;
        }

        console.error(
          "Unable to refresh live match:",
          error
        );

        setError(
          "Unable to refresh the live score."
        );
      }

      if (!cancelled) {
        timeoutId =
          window.setTimeout(
            refreshMatch,
            LIVE_POLL_INTERVAL_MS
          );
      }
    }

    refreshMatch();

    function handleVisibilityChange() {
      if (
        document.visibilityState ===
          "visible" &&
        !cancelled
      ) {
        if (timeoutId) {
          window.clearTimeout(
            timeoutId
          );
        }

        refreshMatch();
      }
    }

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      cancelled = true;

      setIsPolling(false);

      if (timeoutId) {
        window.clearTimeout(
          timeoutId
        );
      }

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [
    enabled,
    initialMatch.id,
    initialMatch.status,
  ]);

  return {
    match,
    isPolling,
    error,
  };
}