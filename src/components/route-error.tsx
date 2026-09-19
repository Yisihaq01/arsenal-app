"use client";

import { useEffect } from "react";

type RouteErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
  title: string;
  message: string;
};

export function RouteError({
  error,
  reset,
  title,
  message,
}: RouteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[50vh] items-center justify-center">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10">
          <span className="text-xl font-bold text-red-400">
            !
          </span>
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight">
          {title}
        </h1>

        <p className="mt-3 text-sm leading-6 text-white/50">
          {message}
        </p>

        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
        >
          Try again
        </button>
      </div>
    </section>
  );
}