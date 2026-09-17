"use client";

import { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;

  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
};

const VISIT_COUNT_KEY =
  "arsenal-pwa-visit-count";

const VISIT_SESSION_KEY =
  "arsenal-pwa-visit-counted";

const DISMISSED_SESSION_KEY =
  "arsenal-pwa-install-dismissed";

export function InstallPrompt() {
  const [
    installEvent,
    setInstallEvent,
  ] =
    useState<BeforeInstallPromptEvent | null>(
      null
    );

  const [
    visitCount,
    setVisitCount,
  ] = useState(0);

  const [
    dismissed,
    setDismissed,
  ] = useState(true);

  const [
    isInstalled,
    setIsInstalled,
  ] = useState(false);

  useEffect(() => {
    const runningStandalone =
      window.matchMedia(
        "(display-mode: standalone)"
      ).matches;

    const iosStandalone =
      "standalone" in navigator &&
      (
        navigator as Navigator & {
          standalone?: boolean;
        }
      ).standalone === true;

    if (
      runningStandalone ||
      iosStandalone
    ) {
      setIsInstalled(true);
      return;
    }

    const wasDismissed =
      sessionStorage.getItem(
        DISMISSED_SESSION_KEY
      ) === "true";

    setDismissed(wasDismissed);

    let count = Number(
      localStorage.getItem(
        VISIT_COUNT_KEY
      ) ?? "0"
    );

    const countedThisSession =
      sessionStorage.getItem(
        VISIT_SESSION_KEY
      ) === "true";

    if (!countedThisSession) {
      count += 1;

      localStorage.setItem(
        VISIT_COUNT_KEY,
        String(count)
      );

      sessionStorage.setItem(
        VISIT_SESSION_KEY,
        "true"
      );
    }

    setVisitCount(count);

    function handleBeforeInstallPrompt(
      event: Event
    ) {
      event.preventDefault();

      setInstallEvent(
        event as BeforeInstallPromptEvent
      );
    }

    function handleAppInstalled() {
      setIsInstalled(true);
      setInstallEvent(null);

      localStorage.removeItem(
        VISIT_COUNT_KEY
      );

      sessionStorage.removeItem(
        DISMISSED_SESSION_KEY
      );
    }

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstallPrompt
    );

    window.addEventListener(
      "appinstalled",
      handleAppInstalled
    );

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );

      window.removeEventListener(
        "appinstalled",
        handleAppInstalled
      );
    };
  }, []);

  async function handleInstall() {
    if (!installEvent) {
      return;
    }

    await installEvent.prompt();

    const choice =
      await installEvent.userChoice;

    if (
      choice.outcome === "accepted"
    ) {
      setInstallEvent(null);
    } else {
      sessionStorage.setItem(
        DISMISSED_SESSION_KEY,
        "true"
      );

      setDismissed(true);
    }
  }

  function handleDismiss() {
    sessionStorage.setItem(
      DISMISSED_SESSION_KEY,
      "true"
    );

    setDismissed(true);
  }

  if (
    visitCount < 2 ||
    !installEvent ||
    dismissed ||
    isInstalled
  ) {
    return null;
  }

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-2xl border border-white/10 bg-zinc-950 p-4 shadow-2xl sm:left-auto sm:right-6 sm:mx-0 sm:w-full">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-sm font-bold text-white">
          AFC
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-white">
            Install Arsenal
          </p>

          <p className="mt-1 text-sm leading-5 text-white/50">
            Add the app to your device
            for quick access to fixtures,
            scores, results, and match
            updates.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={handleInstall}
              className="inline-flex h-9 items-center justify-center rounded-md bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-500"
            >
              Install
            </button>

            <button
              type="button"
              onClick={handleDismiss}
              className="inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white"
            >
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}