"use client";

import { useEffect, useState } from "react";

type CountdownValue = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
  isReady: boolean;
};

function calculateRemainingTime(
  utcKickoff: string
): CountdownValue {
  const kickoffTime =
    new Date(utcKickoff).getTime();

  const now = Date.now();

  const difference =
    Math.max(kickoffTime - now, 0);

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: difference <= 0,
    isReady: true,
  };
}

export function useCountdown(
  utcKickoff: string
): CountdownValue {
  const [countdown, setCountdown] =
    useState<CountdownValue>({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: false,
      isReady: false,
    });

  useEffect(() => {
    function updateCountdown() {
      setCountdown(
        calculateRemainingTime(
          utcKickoff
        )
      );
    }

    updateCountdown();

    const interval = window.setInterval(
      updateCountdown,
      1000
    );

    return () => {
      window.clearInterval(interval);
    };
  }, [utcKickoff]);

  return countdown;
}