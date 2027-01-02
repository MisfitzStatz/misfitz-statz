import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Player Statistics",
  description:
    "Search Misfitz player profiles and explore match history, hero performance, relics, gears and progression statistics.",
  alternates: { canonical: "/stats/" },
  robots: { index: false, follow: true },
};

export default function StatsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
