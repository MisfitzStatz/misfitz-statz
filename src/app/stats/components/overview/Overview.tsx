"use client";

import { useEffect, useState } from "react";
import ReportModal from "@/components/ReportModal";
import DesktopOverview from "./DesktopOverview";
import TabletOverview from "./TabletOverview";
import MobileOverview from "./MobileOverview";
import type { StatsResponse } from "../../types/stats";
import { calculateGameAchievements, MISFITZ_STATZ_ACHIEVEMENTS, type GameAchievementDisplayItem } from "./achievements";

const PROFILE_PICTURES = ["/stats/pfp/beat.png", "/stats/pfp/ray.png", "/stats/pfp/rush.png", "/stats/pfp/shade.png", "/stats/pfp/drip.png", "/stats/pfp/gloss.png", "stats/pfp/fera.png"];

export interface OverviewViewData {
  playerName: string;
  playerId: string;
  profilePicture: string | null;
  accountCreated: string | null;
  level: number;
  playtime: string;
  matches: number;
  heroesUnlocked: number;
  heroesTotal: number;
  highestStreak: number;
  longestRun: string;
  biggestExtraction: number;
  totalScore: number;
  relicsExtracted: number;
  worldBossDefeated: number;
  mythicGears: number;
  achievements: string[];
  gameAchievements: GameAchievementDisplayItem[];
}

interface OverviewProps { data: StatsResponse; }

function getRandomProfilePicture(): string {
  const index = Math.floor(Math.random() * PROFILE_PICTURES.length);
  return PROFILE_PICTURES[index];
}

function formatMinutes(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes < 0) return "Unknown";

  const totalMinutes = Math.floor(minutes);
  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  if (hours > 0) return `${hours}h ${remainingMinutes}m`;
  return `${remainingMinutes}m`;
}

function formatDate(timestamp: string): string | null {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(date);
}

function getAccountCreated(data: StatsResponse): string | null {
  return formatDate(data.player.createdAt);
}

function getGearCount(data: StatsResponse): number {
  return data.gears.total;
}

function createOverviewData(data: StatsResponse, profilePicture: string | null): OverviewViewData {
  const achievementRank = new Map(
    MISFITZ_STATZ_ACHIEVEMENTS.map((achievement, index) => [achievement.id, index])
  );

  return {
    playerName: data.player.name,
    playerId: data.player.id,
    profilePicture,
    accountCreated: getAccountCreated(data),
    level: data.player.fameLevel,
    playtime: formatMinutes(data.matchstats.time),
    matches: data.matchstats.played,
    heroesUnlocked: data.heroes.length,
    heroesTotal: data.heroes.length,
    highestStreak: data.matchstats.bestExtractionStreak,
    longestRun: formatMinutes(data.matchstats.longestRun),
    biggestExtraction: data.matchstats.biggestExtraction,
    totalScore: data.heroes.reduce((total, hero) => total + (hero.stats.score ?? 0), 0),
    relicsExtracted: data.matchstats.relicsExtracted,
    worldBossDefeated: data.matchstats.worldBossesKilled,
    mythicGears: data.gears.byRarity.mythic,
    achievements: [...data.badges].sort(
      (a, b) =>
        (achievementRank.get(a) ?? Number.MAX_SAFE_INTEGER) -
        (achievementRank.get(b) ?? Number.MAX_SAFE_INTEGER)
    ),
    gameAchievements: calculateGameAchievements(data),
  };
}

export default function Overview({ data }: OverviewProps) {
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  useEffect(() => {
    setProfilePicture(getRandomProfilePicture());
    setCopied(false);
  }, [data.player.id]);

  const overviewData = createOverviewData(data, profilePicture);

  const copyText = async (text: string) => {
    let copiedSuccessfully = false;
    if (navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(text); copiedSuccessfully = true; }
      catch { copiedSuccessfully = false; }
    }
    if (!copiedSuccessfully) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.top = "0";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      try { copiedSuccessfully = document.execCommand("copy"); }
      catch { copiedSuccessfully = false; }
      textarea.remove();
    }
    if (!copiedSuccessfully) { setCopied(false); return; }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPlayerId = () => { void copyText(overviewData.playerId); };
  const handleCopyProfileLink = () => {
    const url = `https://misfitzstatz.com/stats/#${encodeURIComponent(overviewData.playerId)}`;
    void copyText(url);
  };
  const handleOpenReport = () => setShowReportModal(true);
  const handleCloseReport = () => setShowReportModal(false);

  return (
    <section className="mt-10 w-full">
      <div className="hidden lg:block"><DesktopOverview data={overviewData} copied={copied} onCopyProfileLink={handleCopyProfileLink} onCopyPlayerId={handleCopyPlayerId} onReport={handleOpenReport} /></div>
      <div className="hidden md:block lg:hidden"><TabletOverview data={overviewData} copied={copied} onCopyProfileLink={handleCopyProfileLink} onCopyPlayerId={handleCopyPlayerId} onReport={handleOpenReport} /></div>
      <div className="block md:hidden"><MobileOverview data={overviewData} copied={copied} onCopyProfileLink={handleCopyProfileLink} onCopyPlayerId={handleCopyPlayerId} onReport={handleOpenReport} /></div>
      {showReportModal && <ReportModal open={showReportModal} playerId={overviewData.playerId} playerName={overviewData.playerName} onClose={handleCloseReport} />}
    </section>
  );
}
