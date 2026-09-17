import Link from "next/link";

export default function OfflinePage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center">
      <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          Offline
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          You&apos;re offline
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/50">
          This Arsenal app needs an internet connection to load fresh fixtures,
          live scores, results, and table data.
        </p>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/40">
          Reconnect to the internet and try again.
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-md bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-white/90"
          >
            Try again
          </Link>
        </div>
      </div>
    </section>
  );
}