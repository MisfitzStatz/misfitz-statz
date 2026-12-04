"use client";

import Image from "next/image";
import type { StatsResponse } from "@/app/stats/types/stats";

interface Props {
  data: StatsResponse;
  seasons: string[];
  selectedSeason: string;
  onSeasonChange: (season: string) => void;
  isLocked: boolean;
  selectedGearData: any;
  blueprintsExtracted: number;
}

const RARITIES = ["Common", "Rare", "Epic", "Legendary", "Mythic"] as const;
function formatNumber(value: number) { return value.toLocaleString("en-US"); }
function formatSeasonName(seasonId: string) { return seasonId.replace(/^Season_/, "").replace(/_/g, " "); }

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

export default function DesktopGears({ data, seasons, selectedSeason, onSeasonChange, isLocked, selectedGearData, blueprintsExtracted }: Props) {
  const gearData = selectedSeason === "total" ? data.gear : selectedGearData;
  const rarityTotal = RARITIES.reduce((total, rarity) => total + Number(gearData?.byRarity?.[rarity.toLowerCase()] ?? 0), 0);
  return (
    <div className="w-full rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-10 py-9">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-white">Gears</h2>
        <select value={selectedSeason} onChange={(event) => onSeasonChange(event.target.value)} className="h-11 min-w-[190px] border border-cyan-300/40 bg-[#111b2b] px-4 text-sm font-bold uppercase tracking-wide text-white outline-none focus:border-cyan-300/80">
          <option value="total">Total</option>
          {seasons.map((season) => <option key={season} value={season}>{formatSeasonName(season)}</option>)}
        </select>
      </div>
        {isLocked ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <Image src="/goldengoose.png" alt="Golden Goose" width={180} height={180} className="mb-6 object-contain" />
            <h3 className="text-2xl font-bold text-white">Login required</h3>
            <p className="mt-3 max-w-md text-lg text-white/60">Log in to view season statistics.</p>
          </div>
        ): (
        <div className="grid grid-cols-2 gap-8">
          <section className="min-w-0">
        <h3 className="border-b border-cyan-300/30 pb-3 text-2xl font-bold text-white">General</h3>
        <div className="mt-6 space-y-5">
          <StatRow label="Blueprints found" value={Number(gearData?.blueprintsUnlocked ?? 0)} />
          <StatRow label="Blueprints extracted" value={blueprintsExtracted} />
          <StatRow label="Gears collected" value={Number(gearData?.total ?? 0)} />
        </div>
        <div className="mt-7">
          <h4 className="border-b border-cyan-300/20 pb-3 text-lg font-bold text-white">Gear Parts</h4>
          <div className="mt-5 space-y-5">
            <StatRow label="Attack" value={Number(gearData?.byPart?.attack ?? 0)} />
            <StatRow label="Defense" value={Number(gearData?.byPart?.defense ?? 0)} />
            <StatRow label="Utility" value={Number(gearData?.byPart?.utility ?? 0)} />
          </div>
        </div>
      </section>
          <section className="min-w-0 border-l border-cyan-400/60 pl-7">
        <h3 className="border-b border-cyan-300/30 pb-3 text-2xl font-bold text-white">Gear Collection</h3>
        <div className="mt-6 space-y-5">
          {RARITIES.map((rarity) => {
            const value = Number(gearData?.byRarity?.[rarity.toLowerCase()] ?? 0);
            const percentage = rarityTotal > 0 ? (value / rarityTotal) * 100 : 0;
            const rarityStyle = getRarityStyle(rarity);
            return (
              <div key={rarity}>
                <StatRow label={rarity} value={value} rarity />
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full transition-all" style={{ width: `${percentage}%`, backgroundColor: rarityStyle?.color, boxShadow: rarityStyle ? `0 0 10px ${rarityStyle.color}55` : undefined }} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-lg font-bold text-white/90">Total collection</span>
          <span className="text-lg font-black text-white">{formatNumber(Number(gearData?.total ?? 0))}</span>
        </div>
      </section>
        </div>
      )}
    </div>
  );
}
