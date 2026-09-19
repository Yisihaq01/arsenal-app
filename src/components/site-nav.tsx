import Link from "next/link";

import { NAV_ITEMS } from "@/lib/constants";

export function SiteNav() {
  return (
    <header
      className="
        sticky
        top-0
        z-50
        border-b
        border-white/10
        bg-black/80
        pt-[env(safe-area-inset-top)]
        backdrop-blur
      "
    >
      <div
        className="
          mx-auto
          flex
          h-14
          max-w-7xl
          items-center
          justify-between
          pl-[calc(1rem+env(safe-area-inset-left))]
          pr-[calc(1rem+env(safe-area-inset-right))]
          sm:pl-[calc(1.5rem+env(safe-area-inset-left))]
          sm:pr-[calc(1.5rem+env(safe-area-inset-right))]
          lg:pl-[calc(2rem+env(safe-area-inset-left))]
          lg:pr-[calc(2rem+env(safe-area-inset-right))]
        "
      >
        <Link
          href="/"
          className="text-lg font-bold tracking-tight"
        >
          <span
            style={{
              color:
                "var(--arsenal-red)",
            }}
          >
            Arsenal
          </span>
        </Link>

        <nav className="flex gap-4 overflow-x-auto text-sm text-white/70 sm:gap-6">
          {NAV_ITEMS.map(
            (link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
      </div>
    </header>
  );
}