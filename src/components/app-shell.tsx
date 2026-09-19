"use client";

import { usePathname } from "next/navigation";

import { InstallPrompt } from "@/components/install-prompt";
import { SiteNav } from "@/components/site-nav";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({
  children,
}: AppShellProps) {
  const pathname = usePathname();

  const isWidget =
    pathname === "/widget";

  if (isWidget) {
    return (
      <main className="min-h-screen">
        {children}
      </main>
    );
  }

  return (
    <>
      <SiteNav />

      <main
        className="
          mx-auto
          w-full
          max-w-6xl
          pt-8
          pb-[calc(2rem+env(safe-area-inset-bottom))]
          pl-[calc(1rem+env(safe-area-inset-left))]
          pr-[calc(1rem+env(safe-area-inset-right))]
          sm:pl-[calc(1.5rem+env(safe-area-inset-left))]
          sm:pr-[calc(1.5rem+env(safe-area-inset-right))]
          lg:pl-[calc(2rem+env(safe-area-inset-left))]
          lg:pr-[calc(2rem+env(safe-area-inset-right))]
        "
      >
        {children}
      </main>

      <InstallPrompt />
    </>
  );
}