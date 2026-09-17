"use client";

import { useCountdown } from "@/hooks/use-countdown";

type CountdownProps = {
  utcKickoff: string;
};

export function Countdown({
  utcKickoff,
}: CountdownProps) {
  const {
    days,
    hours,
    minutes,
    seconds,
    isComplete,
    isReady,
  } = useCountdown(utcKickoff);

  if (!isReady) {
    return (
      <div className="mt-5 text-sm text-white/40">
        Loading countdown...
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="mt-5">
        <span className="rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400">
          Kickoff time
        </span>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-white/40">
        Kickoff in
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        <CountdownUnit
          value={days}
          label="Days"
        />

        <CountdownUnit
          value={hours}
          label="Hours"
        />

        <CountdownUnit
          value={minutes}
          label="Minutes"
        />

        <CountdownUnit
          value={seconds}
          label="Seconds"
        />
      </div>
    </div>
  );
}

type CountdownUnitProps = {
  value: number;
  label: string;
};

function CountdownUnit({
  value,
  label,
}: CountdownUnitProps) {
  return (
    <div className="min-w-20 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-center">
      <div className="text-2xl font-bold tabular-nums sm:text-3xl">
        {String(value).padStart(
          2,
          "0"
        )}
      </div>

      <div className="mt-1 text-xs uppercase tracking-wider text-white/40">
        {label}
      </div>
    </div>
  );
}