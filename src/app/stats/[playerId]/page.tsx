import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Overview from "../components/overview/Overview";
import MatchStats from "../components/matchstats/MatchStats";
import Heroes from "../components/heroes/Heroes";
import Relics from "../components/relics/Relics";
import Gears from "../components/gears/Gears";
import type { StatsResponse } from "../types/stats";
import featuredPlayerSnapshot from "./player.json";

const BASE_URL = "https://misfitzstatz.com";
const FEATURED_PLAYER_ID = "M3o3LLuHqH";
const GUEST_TOKEN = "00000000000000000000000000000000";

type PageProps = { params: Promise<{ playerId: string }> };

const featuredPlayerData = featuredPlayerSnapshot.content as StatsResponse;

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ playerId: FEATURED_PLAYER_ID }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { playerId } = await params;
  if (playerId !== FEATURED_PLAYER_ID) return {};

  const data = featuredPlayerData;
  const title = `${data.player.name} Player Stats`;
  const description = `View ${data.player.name}'s Misfitz statistics: Fame Level ${data.player.fameLevel}, ${data.matchstats.played} matches, ${data.matchstats.playersKilled} players killed and ${data.matchstats.relicsCollected} relics collected.`;
  const url = `${BASE_URL}/stats/${FEATURED_PLAYER_ID}/`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "MisfitzStatz",
      type: "profile",
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function FeaturedPlayerPage({ params }: PageProps) {
  const { playerId } = await params;
  if (playerId !== FEATURED_PLAYER_ID) notFound();

  const data = featuredPlayerData;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-white select-none">
      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-5 py-8 text-center sm:px-6 sm:py-10">
        <div className="relative w-full">
          <header className="mx-auto mb-8 max-w-3xl">
            <h1 className="text-3xl font-black tracking-wide sm:text-4xl">
              {data.player.name} Player Statistics
            </h1>
            <p className="mt-3 text-sm text-white/60 sm:text-base">
              Public Misfitz player profile and all-time statistics on MisfitzStatz.
            </p>
            <p className="mt-2 text-xs text-white/40">Player ID: {data.player.id}</p>
          </header>
          <Overview data={data} />
          <MatchStats data={data} />
          <Heroes data={data} />
          <Relics data={data} />
          <Gears data={data} />
        </div>
      </section>
    </main>
  );
}
