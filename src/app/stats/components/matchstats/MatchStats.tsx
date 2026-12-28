"use client";

import { useMemo, useState } from "react";
import type { StatsResponse, MatchStats as MatchStatsData } from "@/app/stats/types/stats";
import { useAuth } from "@/lib/AuthContext";
import DesktopMatchStats from "./DesktopMatchStats";
import TabletMatchStats from "./TabletMatchStats";
import MobileMatchStats from "./MobileMatchStats";
import { getAvailableSeasons } from "@/app/stats/utils/seasons";

interface MatchStatsProps {
  data: StatsResponse;
}

export default function MatchStats({ data }: MatchStatsProps) {
  const { loggedIn } = useAuth();
  const [selectedSeason, setSelectedSeason] = useState("total");

  const seasons = useMemo(
    () => getAvailableSeasons(data.matchstats.seasons),
    [data.matchstats.seasons]
  );

  const isHistorySeason = selectedSeason !== "total";
  const selectedSeasonStats = selectedSeason === "total"
    ? data.matchstats
    : data.matchstats.seasons?.[selectedSeason]?.matchStats;

  const emptySeasonStats = useMemo(() => {
    const zeroed = Object.fromEntries(
      Object.entries(data.matchstats).map(([key, value]) => [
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
  }, [data.matchstats]);

  const selectedStats: MatchStatsData =
    selectedSeason === "total"
      ? data.matchstats
      : ({
          ...emptySeasonStats,
          ...(selectedSeasonStats ?? {}),
          seasons: data.matchstats.seasons,
        } as MatchStatsData);

  // Biggest extraction is always an all-time value, independent of the selected season.
  const stats: MatchStatsData = {
    ...selectedStats,
    biggestExtraction: data.matchstats.biggestExtraction,
  };

  const currentExtractionStreak = data.matchstats.currentExtractionStreak;
  const totalBlueprintsExtracted = data.matchstats.blueprintsExtracted;

  return (
    <section className="mt-10 w-full">
      <div className="hidden lg:block">
        <DesktopMatchStats
          stats={stats}
          seasons={seasons}
          selectedSeason={selectedSeason}
          onSeasonChange={setSelectedSeason}
          currentExtractionStreak={currentExtractionStreak}
          totalBlueprintsExtracted={totalBlueprintsExtracted}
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
          totalBlueprintsExtracted={totalBlueprintsExtracted}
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
          totalBlueprintsExtracted={totalBlueprintsExtracted}
          loggedIn={loggedIn}
          isHistorySeason={isHistorySeason}
        />
      </div>
    </section>
  );
}
