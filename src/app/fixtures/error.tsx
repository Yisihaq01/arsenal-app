"use client";

import { RouteError } from "@/components/route-error";

type FixturesErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function FixturesError({
  error,
  reset,
}: FixturesErrorProps) {
  return (
    <RouteError
      error={error}
      reset={reset}
      title="Unable to load fixtures"
      message="We couldn't load Arsenal's upcoming fixtures. Please try again."
    />
  );
}