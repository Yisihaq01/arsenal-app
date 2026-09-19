"use client";

import { RouteError } from "@/components/route-error";

type ResultsErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function ResultsError({
  error,
  reset,
}: ResultsErrorProps) {
  return (
    <RouteError
      error={error}
      reset={reset}
      title="Unable to load results"
      message="We couldn't load Arsenal's recent results. Please try again."
    />
  );
}