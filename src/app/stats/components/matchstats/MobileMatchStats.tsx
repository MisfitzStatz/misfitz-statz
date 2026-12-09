"use client";

import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { MatchStats } from "@/app/stats/types/stats";

interface MobileMatchStatsProps {
  stats: MatchStats;
  seasons: string[];
  selectedSeason: string;
  onSeasonChange: (season: string) => void;
  currentExtractionStreak: number;
  loggedIn: boolean;
  isHistorySeason: boolean;
}

interface MatchStatProps { label: string; value: string | number; color?: string; }

function MatchStat({ label, value, color }: MatchStatProps) {
  return (
    <div className="flex min-w-0 items-baseline justify-between gap-4 border-b border-cyan-300/10 pb-4">
      <span className="min-w-0 text-sm font-bold" style={color ? { color } : undefined}>{label}</span>
      <span className="shrink-0 text-right text-sm font-normal" style={color ? { color } : undefined}>{typeof value === "number" ? value.toLocaleString("en-US") : value}</span>
    </div>
  );
}

function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0m";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

function formatSeasonName(season: string) {
  if (season === "total") return "Total";
  return season.replace(/^Season_/, "").replace(/_/g, " ");
}

function getExtractionRate(stats: MatchStats) {
  if (stats.played <= 0) return 0;
  return Math.round((stats.extracted / stats.played) * 100);
}

function ExtractionRate({ value }: { value: number }) {
  const percentage = Math.max(0, Math.min(100, value));
  const angle = percentage * 3.6;
  return (
    <div className="flex items-center justify-between gap-4 border-b border-cyan-300/10 pb-4">
      <span className="text-sm font-bold text-white/85">Extraction Rate</span>
      <div className="relative h-20 w-20 shrink-0 rounded-full" style={{ background: `conic-gradient(#7CFF00 0deg ${angle}deg, #ef4444 ${angle}deg 360deg)` }}>
        <div className="absolute inset-[5px] rounded-full bg-[#111b2b]" />
        <div className="absolute inset-0 flex items-center justify-center"><span className="text-sm font-bold text-white">{percentage}%</span></div>
      </div>
    </div>
  );
}

function KillDeathRatio({ kills, deaths }: { kills: number; deaths: number }) {
  const total = kills + deaths;
  const killShare = total > 0 ? (kills / total) * 100 : 0;
  const ratio = deaths > 0 ? (kills / deaths).toFixed(2) : kills > 0 ? "∞" : "0.00";
  const background = total > 0
    ? `conic-gradient(#7CFF00 0% ${killShare}%, #ef4444 ${killShare}% 100%)`
    : "#64748b";

  return (
    <div className="flex items-center justify-between gap-4 border-b border-cyan-300/10 pb-4">
      <span className="text-sm font-bold text-white/85">Kill/Death ratio</span>
      <div className="relative h-20 w-20 shrink-0 rounded-full" style={{ background }}>
        <div className="absolute inset-[5px] rounded-full bg-[#111b2b]" />
        <div className="absolute inset-0 flex items-center justify-center"><span className="text-sm font-bold text-white">{ratio}</span></div>
      </div>
    </div>
  );
}


function BotKillDonut({ totalBots, miniBosses, worldBosses }: {
  totalBots: number;
  miniBosses: number;
  worldBosses: number;
}) {
  const normalBots = Math.max(0, totalBots - miniBosses - worldBosses);
  const total = normalBots + miniBosses + worldBosses;
  const normalEnd = total > 0 ? (normalBots / total) * 100 : 0;
  const miniEnd = total > 0 ? normalEnd + (miniBosses / total) * 100 : 0;
  const background = total > 0
    ? `conic-gradient(#3B82F6 0% ${normalEnd}%, #22C55E ${normalEnd}% ${miniEnd}%, #FACC15 ${miniEnd}% 100%)`
    : "#64748b";

  return (
    <div className="flex justify-end pt-2">
      <div className="relative h-20 w-20 shrink-0 rounded-full" style={{ background }}>
        <div className="absolute inset-[5px] rounded-full bg-[#111b2b]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-white">{totalBots.toLocaleString("en-US")}</span>
        </div>
      </div>
    </div>
  );
}

export default function MobileMatchStats({ stats, seasons, selectedSeason, onSeasonChange, currentExtractionStreak, loggedIn, isHistorySeason }: MobileMatchStatsProps) {
  const [showGeneralStats, setShowGeneralStats] = useState(true);
  const [showSpecialStats, setShowSpecialStats] = useState(true);
  const playtime = stats.time * 60;
  const played = stats.played;
  const extractions = stats.extracted;
  const deaths = stats.deaths;
  const relicsCollected = stats.relicsCollected;
  const relicsExtracted = stats.relicsExtracted;
  const teamUps = stats.teamUps;
  const teammatesRevived = stats.teammatesRevived;
  const botsKilled = Number(stats.botsKilled ?? 0);
  const miniBossesKilled = stats.miniBossesKilled;
  const worldBossesKilled = stats.worldBossesKilled;
  const mostWantedSurvived = stats.bountiesSurvived;
  const bountiesClaimed = stats.bountiesClaimed;
  const biggestExtraction = stats.biggestExtraction;
const blueprintsExtracted = Number((stats as MatchStats & { blueprintsExtracted?: number }).blueprintsExtracted ?? 0);
  const extractionRate = stats.extractRate ?? getExtractionRate(stats);
const kills = Number((stats as MatchStats & { kills?: number }).kills ?? 0) - botsKilled;  
const runsAbandoned = Number((stats as MatchStats & { runsAbandoned?: number }).runsAbandoned ?? 0);

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-5 py-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white">Match Stats</h2>
          <select value={selectedSeason} onChange={(event) => onSeasonChange(event.target.value)} className="h-10 min-w-0 max-w-[130px] border border-cyan-300/40 bg-[#111b2b] px-3 text-sm font-bold text-white outline-none transition hover:border-cyan-300/60 focus:border-cyan-300/80">
            <option value="total">Total</option>
            {seasons.map((season) => <option key={season} value={season}>{formatSeasonName(season)}</option>)}
          </select>
        </div>
        {isHistorySeason && !loggedIn ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
            <Image src="/goldengoose.png" alt="Golden Goose" width={120} height={120} className="mb-4 object-contain" />
            <h3 className="text-xl font-bold text-white">Login required</h3>
            <p className="mt-2 text-sm text-white/60">Log in to view season statistics.</p>
          </div>
        ) : (
          <div className="mt-7">
            <section>
              <button type="button" onClick={() => setShowGeneralStats((current) => !current)} className="flex w-full items-center justify-between border-b border-cyan-300/30 pb-3 text-left">
                <h3 className="text-xl font-bold text-white">General Stats</h3>
                {showGeneralStats ? <ChevronUp size={20} className="text-white/55" /> : <ChevronDown size={20} className="text-white/55" />}
              </button>
              {showGeneralStats && (
                <div className="mt-5 space-y-4">
                  <MatchStat label="Playtime" value={formatDuration(playtime)} />
                  <MatchStat label="Played" value={played} />
                  <MatchStat label="Extractions" value={extractions} />
                  <MatchStat label="Runs abandoned" value={runsAbandoned} />
                  <MatchStat label="Deaths" value={deaths} />
                  <MatchStat label="Kills" value={kills} />
                  <ExtractionRate value={extractionRate} />
                  <KillDeathRatio kills={kills} deaths={deaths} />
                  <MatchStat label="Relics collected" value={relicsCollected} />
                  <MatchStat label="Relics extracted" value={relicsExtracted} />
                  <MatchStat label="Team Ups" value={teamUps} />
                  <MatchStat label="Teammates revived" value={teammatesRevived} />
                  <MatchStat label="Current Extraction streak" value={currentExtractionStreak} />
                  <MatchStat label="Highest Extraction streak" value={stats.bestExtractionStreak} />
                </div>
              )}
            </section>
            <section className="mt-8">
              <button type="button" onClick={() => setShowSpecialStats((current) => !current)} className="flex w-full items-center justify-between border-b border-cyan-300/30 pb-3 text-left">
                <h3 className="text-xl font-bold text-white">Special Stats</h3>
                {showSpecialStats ? <ChevronUp size={20} className="text-white/55" /> : <ChevronDown size={20} className="text-white/55" />}
              </button>
              {showSpecialStats && (
                <div className="mt-5 space-y-4">
                  <MatchStat label="Bots killed" value={botsKilled} color="#3B82F6" />
                  <MatchStat label="Mini bosses killed" value={miniBossesKilled} color="#22C55E" />
                  <MatchStat label="World boss killed" value={worldBossesKilled} color="#FACC15" />
                  <MatchStat label="Bounty survived" value={mostWantedSurvived} />
                  <MatchStat label="Killed bounty" value={bountiesClaimed} />
                  <MatchStat label="Biggest extraction" value={biggestExtraction} />
                  <BotKillDonut totalBots={botsKilled} miniBosses={miniBossesKilled} worldBosses={worldBossesKilled} />
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
