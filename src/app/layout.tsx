import type { Metadata } from "next";

import { Geist } from "next/font/google";

import { AppShell } from "@/components/app-shell";
import { ServiceWorkerRegister } from "@/components/service-worker-register";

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

        <AppShell>
          {children}
        </AppShell>
      </body>
    </html>
  );
}