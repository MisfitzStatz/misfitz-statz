"use client";

import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { MatchStats } from "@/app/stats/types/stats";
import { getSeasonDisplayName } from "@/app/stats/utils/seasonNames";

interface MobileMatchStatsProps {
  stats: MatchStats;
  seasons: string[];
  selectedSeason: string;
  onSeasonChange: (season: string) => void;
  currentExtractionStreak: number;
  totalBlueprintsExtracted: number;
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



function ExtractionRate({ rate }: { rate: number }) {
  const safeRate = Math.max(0, Math.min(100, Number.isFinite(rate) ? rate : 0));
  const background = `conic-gradient(#7CFF00 0% ${safeRate}%, #ef4444 ${safeRate}% 100%)`;

  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm font-bold text-white/90">Extraction Rate</span>
      <div className="relative h-20 w-20 shrink-0 rounded-full" style={{ background }}>
        <div className="absolute inset-[5px] rounded-full bg-[#111b2b]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-white">{safeRate}%</span>
        </div>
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


function BotKillDonut({ trashbots, miniBosses, worldBosses, playerKills }: {
  trashbots: number;
  miniBosses: number;
  worldBosses: number;
  playerKills: number;
}) {
  const total = trashbots + miniBosses + worldBosses + playerKills;
  const playerEnd = total > 0 ? (playerKills / total) * 100 : 0;
  const trashEnd = total > 0 ? playerEnd + (trashbots / total) * 100 : 0;
  const miniEnd = total > 0 ? trashEnd + (miniBosses / total) * 100 : 0;
  const worldEnd = total > 0 ? miniEnd + (worldBosses / total) * 100 : 0;
  const background = total > 0
    ? `conic-gradient(#EF4444 0% ${playerEnd}%, #3B82F6 ${playerEnd}% ${trashEnd}%, #22C55E ${trashEnd}% ${miniEnd}%, #FACC15 ${miniEnd}% ${worldEnd}%, #EF4444 ${worldEnd}% 100%)`
    : "#64748b";

  return (
    <div className="flex items-center justify-between gap-4 pt-2">
      <span className="text-sm font-bold text-white/90">Kill distribution</span>
      <div className="relative h-20 w-20 shrink-0 rounded-full" style={{ background }}>
        <div className="absolute inset-[5px] rounded-full bg-[#111b2b]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-white">{total.toLocaleString("en-US")}</span>
        </div>
      </div>
    </div>
  );
}

export default function MobileMatchStats({ stats, seasons, selectedSeason, onSeasonChange, currentExtractionStreak, totalBlueprintsExtracted, loggedIn, isHistorySeason }: MobileMatchStatsProps) {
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
  const miniBossesKilled = Number(stats.miniBossesKilled ?? 0);
  const worldBossesKilled = Number(stats.worldBossesKilled ?? 0);
  const trashbotsKilled = Math.max(0, botsKilled - miniBossesKilled - worldBossesKilled);
  const biggestExtraction = Number(stats.biggestExtraction ?? 0);
  const mostWantedSurvived = stats.bountiesSurvived;
  const bountiesClaimed = stats.bountiesClaimed;
  const blueprintsExtracted = totalBlueprintsExtracted;
  const kills = Number(stats.kills ?? 0);
  const playerKills = Number(stats.playersKilled ?? 0);
  const runsAbandoned = Number((stats as MatchStats & { runsAbandoned?: number }).runsAbandoned ?? 0);

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-5 py-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white">Match Stats</h2>
          <select value={selectedSeason} onChange={(event) => onSeasonChange(event.target.value)} className="h-10 min-w-0 max-w-[130px] border border-cyan-300/40 bg-[#111b2b] px-3 text-sm font-bold text-white outline-none transition hover:border-cyan-300/60 focus:border-cyan-300/80">
            <option value="total">Total</option>
            {seasons.map((season) => <option key={season} value={season}>{getSeasonDisplayName(season)}</option>)}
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
                  <MatchStat label="Blueprints extracted" value={blueprintsExtracted} />
                  <MatchStat label="Biggest extraction" value={biggestExtraction} />
                  <ExtractionRate rate={stats.extractRate} />
                  <KillDeathRatio kills={playerKills} deaths={deaths} />
                  <MatchStat label="Relics collected" value={relicsCollected} />
                  <MatchStat label="Relics extracted" value={relicsExtracted} />
                  <MatchStat label="Bounty survived" value={mostWantedSurvived} />
                        <MatchStat label="Team Ups" value={teamUps} />
                  <MatchStat label="Teammates revived" value={teammatesRevived} />
                  <MatchStat label="Current Extraction streak" value={currentExtractionStreak} />
                  <MatchStat label="Highest Extraction streak" value={stats.bestExtractionStreak} />
                </div>
              )}
            </section>
            <section className="mt-8">
              <button type="button" onClick={() => setShowSpecialStats((current) => !current)} className="flex w-full items-center justify-between border-b border-cyan-300/30 pb-3 text-left">
                <h3 className="text-xl font-bold text-white">Kill Stats</h3>
                {showSpecialStats ? <ChevronUp size={20} className="text-white/55" /> : <ChevronDown size={20} className="text-white/55" />}
              </button>
              {showSpecialStats && (
                <div className="mt-5 space-y-4">
                  <MatchStat label="Kills total" value={kills} />
                  <MatchStat label="Player killed" value={stats.playersKilled} color="#EF4444" />
                  <MatchStat label="Trashbots killed" value={trashbotsKilled} color="#3B82F6" />
                  <MatchStat label="Mini bosses killed" value={miniBossesKilled} color="#22C55E" />
                  <MatchStat label="Worldboss killed" value={worldBossesKilled} color="#FACC15" />
              <MatchStat label="Bounty zeroed" value={bountiesClaimed} />
              <BotKillDonut trashbots={trashbotsKilled} miniBosses={miniBossesKilled} worldBosses={worldBossesKilled} playerKills={playerKills} />
                        </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
