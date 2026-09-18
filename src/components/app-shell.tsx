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

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      <InstallPrompt />
    </>
  );
}