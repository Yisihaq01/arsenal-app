import { Suspense } from "react";

import NotificationToggle from "@/components/notification-toggle";
import { MatchHeroSkeleton } from "@/components/match/match-hero-skeleton";
import { NextMatchSection } from "@/components/match/next-match-section";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">
          Arsenal
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Match Center
        </h1>
      </div>

      <NotificationToggle />

      <Suspense fallback={<MatchHeroSkeleton />}>
        <NextMatchSection />
      </Suspense>
    </section>
  );
}