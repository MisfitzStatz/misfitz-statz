"use client";

import Image from "next/image";
import type { StatsResponse } from "@/app/stats/types/stats";
import { getSeasonDisplayName } from "@/app/stats/utils/seasonNames";

interface Props {
  data: StatsResponse;
  seasons: string[];
  selectedSeason: string;
  onSeasonChange: (season: string) => void;
  displayedSeasonId: string | null;
  selectedSeasonData: any;
  selectedSeasonMatchStats: any;
  isLocked: boolean;
}

function formatNumber(value: number) { return Number(value ?? 0).toLocaleString("en-US"); }

function getRarityStyle(label: string) {
  switch (label) {
    case "Common": return { color: "#7CFF00", textShadow: "0 0 5px rgba(124,255,0,0.55), 0 0 12px rgba(124,255,0,0.25)" };
    case "Rare": return { color: "#00D9FF", textShadow: "0 0 5px rgba(0,217,255,0.55), 0 0 12px rgba(0,217,255,0.25)" };
    case "Epic": return { color: "#B66DFF", textShadow: "0 0 5px rgba(182,109,255,0.55), 0 0 12px rgba(182,109,255,0.25)" };
    case "Legendary": return { color: "#FFD43B", textShadow: "0 0 5px rgba(255,212,59,0.55), 0 0 12px rgba(255,212,59,0.25)" };
    case "Mythic": return { color: "#FF3B3B", textShadow: "0 0 5px rgba(255,59,59,0.55), 0 0 12px rgba(255,59,59,0.25)" };
    default: return undefined;
  }
}

function StatRow({ label, value, rarity }: { label: string; value: string | number; rarity?: boolean }) {
  const rarityStyle = rarity ? getRarityStyle(label) : undefined;
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-lg font-bold" style={rarityStyle ?? { color: "rgba(255,255,255,0.9)" }}>{label}</span>
      <span className="shrink-0 text-right text-lg text-white/75">{typeof value === "number" ? formatNumber(value) : value}</span>
    </div>
  );
}

function LoginRequired() {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
      <Image src="/goldengoose.png" alt="Golden Goose" width={180} height={180} className="mb-6 object-contain" />
      <h3 className="text-2xl font-bold text-white">Login required</h3>
      <p className="mt-3 max-w-md text-lg text-white/60">Log in to view season statistics.</p>
    </div>
  );
}

function SeasonStats({ seasonId, stats, matchStats, isTotal }: { seasonId: string | null; stats: any; matchStats: any; isTotal: boolean }) {
  return (
    <section className="min-w-0">
      <h3 className="border-b border-cyan-300/30 pb-3 text-xl font-bold text-white">
        {isTotal ? `Current Season: ${getSeasonDisplayName(seasonId ?? "")}` : `Selected Season: ${getSeasonDisplayName(seasonId ?? "")}`}
      </h3>
      <div className="mt-6 space-y-4">
        <StatRow label="Relics collected" value={Number(matchStats?.relicsCollected ?? 0)} />
        <StatRow label="Relics extracted" value={Number(matchStats?.relicsExtracted ?? 0)} />
        <StatRow label="Relics opened" value={Number(stats?.totalOpened ?? 0)} />
        <StatRow label="Unique relics found" value={Number(stats?.uniqueCollected ?? 0)} />
      </div>
      <div className="mt-7">
        <h3 className="border-b border-cyan-300/20 pb-3 text-lg font-bold text-white">Rarity</h3>
        <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4">
          <StatRow label="Common" value={Number(stats?.byRarity?.common ?? 0)} rarity />
          <StatRow label="Legendary" value={Number(stats?.byRarity?.legendary ?? 0)} rarity />
          <StatRow label="Rare" value={Number(stats?.byRarity?.rare ?? 0)} rarity />
          <StatRow label="Mythic" value={Number(stats?.byRarity?.mythic ?? 0)} rarity />
          <StatRow label="Epic" value={Number(stats?.byRarity?.epic ?? 0)} rarity />
        </div>
      </div>
    </section>
  );
}

function AllTimeStats({ data }: { data: StatsResponse }) {
  return (
    <section className="min-w-0">
      <h3 className="border-b border-cyan-300/30 pb-3 text-xl font-bold text-white">All-Time</h3>
      <div className="mt-6 space-y-4">
        <StatRow label="Relics collected" value={Number(data.matchstats.relicsCollected ?? 0)} />
        <StatRow label="Relics extracted" value={Number(data.matchstats.relicsExtracted ?? 0)} />
        <StatRow label="Unique relics found" value={Number(data.relics.uniqueCollected ?? 0)} />
        <StatRow label="Seasons completed" value={(data.relics.seasons ?? []).length} />
      </div>
      <div className="mt-7">
        <h3 className="border-b border-cyan-300/20 pb-3 text-lg font-bold text-white">Rarity</h3>
        <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4">
          <StatRow label="Common" value={Number(data.relics.byRarity?.common ?? 0)} rarity />
          <StatRow label="Legendary" value={Number(data.relics.byRarity?.legendary ?? 0)} rarity />
          <StatRow label="Rare" value={Number(data.relics.byRarity?.rare ?? 0)} rarity />
          <StatRow label="Mythic" value={Number(data.relics.byRarity?.mythic ?? 0)} rarity />
          <StatRow label="Epic" value={Number(data.relics.byRarity?.epic ?? 0)} rarity />
        </div>
      </div>
    </section>
  );
}

export default function DesktopRelics({ data, seasons, selectedSeason, onSeasonChange, displayedSeasonId, selectedSeasonData, selectedSeasonMatchStats, isLocked }: Props) {
  return (
    <div className="w-full rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-10 py-9">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-white">Relics</h2>
        <select value={selectedSeason} onChange={(event) => onSeasonChange(event.target.value)} className="h-11 min-w-[190px] border border-cyan-300/40 bg-[#111b2b] px-4 text-sm font-bold uppercase tracking-wide text-white outline-none focus:border-cyan-300/80">
          <option value="total">Total</option>
          {seasons.map((season) => <option key={season} value={season}>{getSeasonDisplayName(season)}</option>)}
        </select>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-12">
        <AllTimeStats data={data} />
        <div className="border-l border-cyan-400/60 pl-10">{isLocked ? <LoginRequired /> : <SeasonStats seasonId={displayedSeasonId} stats={selectedSeasonData} matchStats={selectedSeasonMatchStats} isTotal={selectedSeason === "total"} />}</div>
      </div>
    </div>
  );
}
