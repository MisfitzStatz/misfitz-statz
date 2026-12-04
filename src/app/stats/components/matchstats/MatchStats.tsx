"use client";

import { useMemo, useState } from "react";
import type { StatsResponse, MatchStats as MatchStatsData } from "@/app/stats/types/stats";
import { useAuth } from "@/lib/AuthContext";
import DesktopMatchStats from "./DesktopMatchStats";
import TabletMatchStats from "./TabletMatchStats";
import MobileMatchStats from "./MobileMatchStats";

interface MatchStatsProps {
  data: StatsResponse;
}

export default function MatchStats({ data }: MatchStatsProps) {
  const { loggedIn } = useAuth();
  const [selectedSeason, setSelectedSeason] = useState("total");

  const seasons = useMemo(
    () => Object.keys(data.seasons ?? {}),
    [data.seasons]
  );

  const isHistorySeason = selectedSeason !== "total";
  const selectedSeasonStats = selectedSeason === "total"
    ? data.matchStats
    : data.seasons?.[selectedSeason]?.matchStats;

  const emptySeasonStats = useMemo(() => {
    const zeroed = Object.fromEntries(
      Object.entries(data.matchStats).map(([key, value]) => [
        key,
        typeof value === "number" ? 0 : value,
      ])
    );
    return {
      ...zeroed,
      kills: 0,
      runsAbandoned: 0,
      blueprintsExtracted: 0,
    } as MatchStatsData;
  }, [data.matchStats]);

  const stats: MatchStatsData = selectedSeasonStats ?? (
    selectedSeason === "total" ? data.matchStats : emptySeasonStats
  );

  const currentExtractionStreak = stats.currentExtractionStreak;

  return (
    <section className="mt-10 w-full">
      <div className="hidden lg:block">
        <DesktopMatchStats
          stats={stats}
          seasons={seasons}
          selectedSeason={selectedSeason}
          onSeasonChange={setSelectedSeason}
          currentExtractionStreak={currentExtractionStreak}
          loggedIn={loggedIn}
          isHistorySeason={isHistorySeason}
        />
      </div>

      <div className="hidden md:block lg:hidden">
        <TabletMatchStats
          stats={stats}
          seasons={seasons}
          selectedSeason={selectedSeason}
          onSeasonChange={setSelectedSeason}
          currentExtractionStreak={currentExtractionStreak}
          loggedIn={loggedIn}
          isHistorySeason={isHistorySeason}
        />
      </div>

      <div className="block md:hidden">
        <MobileMatchStats
          stats={stats}
          seasons={seasons}
          selectedSeason={selectedSeason}
          onSeasonChange={setSelectedSeason}
          currentExtractionStreak={currentExtractionStreak}
          loggedIn={loggedIn}
          isHistorySeason={isHistorySeason}
        />
      </div>
    </section>
  );
}
