"use client";

import { RouteError } from "@/components/route-error";

type SquadErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function SquadError({
  error,
  reset,
}: SquadErrorProps) {
  return (
    <RouteError
      error={error}
      reset={reset}
      title="Unable to load the squad"
      message="We couldn't load the Arsenal first-team squad. Please try again."
    />
  );
}