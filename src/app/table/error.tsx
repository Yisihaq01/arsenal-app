"use client";

import { RouteError } from "@/components/route-error";

type TableErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function TableError({
  error,
  reset,
}: TableErrorProps) {
  return (
    <RouteError
      error={error}
      reset={reset}
      title="Unable to load the table"
      message="We couldn't load the current Premier League standings. Please try again."
    />
  );
}