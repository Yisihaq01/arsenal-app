import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { InstallPrompt } from "@/components/install-prompt";
import { ServiceWorkerRegister } from "@/components/service-worker-register";
import { SiteNav } from "@/components/site-nav";

import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arsenal",
  description:
    "Arsenal fixtures, live scores, results, table, squad, and match updates.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body
        className={`${geist.className} min-h-screen bg-black text-white antialiased`}
      >
        <ServiceWorkerRegister />

        <SiteNav />

        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>

        <InstallPrompt />
      </body>
    </html>
  );
}