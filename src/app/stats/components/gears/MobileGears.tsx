"use client";

import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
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
      <span className="text-sm font-bold" style={rarityStyle ?? { color: "rgba(255,255,255,0.9)" }}>{label}</span>
      <span className="shrink-0 text-right text-sm text-white/75">{typeof value === "number" ? formatNumber(value) : value}</span>
    </div>
  );
}

export default function MobileGears({ data, seasons, selectedSeason, onSeasonChange, isLocked, selectedGearData, blueprintsExtracted }: Props) {
  const [showGears, setShowGears] = useState(true);
  const gearData = selectedSeason === "total" ? data.gear : selectedGearData;
  const rarityTotal = RARITIES.reduce((total, rarity) => total + Number(gearData?.byRarity?.[rarity.toLowerCase()] ?? 0), 0);
  return (
    <div className="w-full rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-5 py-6">
      <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={() => setShowGears((current) => !current)} className="flex items-center gap-2 text-left" aria-expanded={showGears}>
            <h2 className="text-xl font-bold text-white">Gears</h2>
            {showGears ? <ChevronUp size={20} className="text-white/55" /> : <ChevronDown size={20} className="text-white/55" />}
          </button>
          <select value={selectedSeason} onChange={(event) => onSeasonChange(event.target.value)} className="h-10 min-w-[140px] border border-cyan-300/40 bg-[#111b2b] px-3 text-sm font-bold uppercase text-white outline-none">
            <option value="total">Total</option>
            {seasons.map((season) => <option key={season} value={season}>{formatSeasonName(season)}</option>)}
          </select>
        </div>
      {showGears && (
        <div className="mt-7">
          {isLocked ? (          
          <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
          <Image src="/goldengoose.png" alt="Golden Goose" width={120} height={120} className="mb-4 object-contain" />
          <h3 className="text-xl font-bold text-white">Login required</h3>
          <p className="mt-2 text-sm text-white/60">Log in to view season statistics.</p>
        </div>
        ) : (
            <div className="space-y-8">
              <section className="min-w-0">
        <h3 className="border-b border-cyan-300/30 pb-3 text-xl font-bold text-white">General</h3>
        <div className="mt-6 space-y-4">
          <StatRow label="Blueprints found" value={Number(gearData?.blueprintsUnlocked ?? 0)} />
          <StatRow label="Blueprints extracted" value={blueprintsExtracted} />
          <StatRow label="Gears collected" value={Number(gearData?.total ?? 0)} />
        </div>
        <div className="mt-7">
          <h4 className="border-b border-cyan-300/20 pb-3 text-lg font-bold text-white">Gear Parts</h4>
          <div className="mt-5 space-y-4">
            <StatRow label="Attack" value={Number(gearData?.byPart?.attack ?? 0)} />
            <StatRow label="Defense" value={Number(gearData?.byPart?.defense ?? 0)} />
            <StatRow label="Utility" value={Number(gearData?.byPart?.utility ?? 0)} />
          </div>
        </div>
      </section>
              <section className="min-w-0">
                <h3 className="border-b border-cyan-300/30 pb-3 text-xl font-bold text-white">Gear Collection</h3>
                <div className="mt-6 space-y-4">
                  {RARITIES.map((rarity) => {
                    const value = Number(gearData?.byRarity?.[rarity.toLowerCase()] ?? 0);
                    const percentage = rarityTotal > 0 ? (value / rarityTotal) * 100 : 0;
                    const rarityStyle = getRarityStyle(rarity);
                    return <div key={rarity}><StatRow label={rarity} value={value} rarity /><div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5"><div className="h-full rounded-full" style={{ width: `${percentage}%`, backgroundColor: rarityStyle?.color }} /></div></div>;
                  })}
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-base font-bold text-white/90">Total collection</span>
                  <span className="text-lg font-black text-white">{formatNumber(Number(gearData?.total ?? 0))}</span>
                </div>
              </section>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
