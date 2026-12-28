"use client";

import { useMemo, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import type { StatsResponse } from "@/app/stats/types/stats";
import DesktopGears from "./DesktopGears";
import TabletGears from "./TabletGears";
import MobileGears from "./MobileGears";
import { getAvailableSeasons } from "@/app/stats/utils/seasons";

interface GearsProps { data: StatsResponse; }

export default function Gears({ data }: GearsProps) {
  const { loggedIn } = useAuth();
  const [selectedSeason, setSelectedSeason] = useState("total");
  const seasons = useMemo(() => getAvailableSeasons(data.matchstats.seasons), [data.matchstats.seasons]);
  const selectedSeasonData = selectedSeason === "total" ? null : (data.matchstats as any).seasons?.[selectedSeason] ?? {};
  const isLocked = selectedSeason !== "total" && !loggedIn;

  const props = {
    data,
    seasons,
    selectedSeason,
    onSeasonChange: setSelectedSeason,
    isLocked,
    selectedGearData: selectedSeasonData?.gear ?? {},
    blueprintsExtracted: Number(data.matchstats.blueprintsExtracted ?? 0),
  };

  return (
    <section className="mt-10 w-full">
      <div className="hidden lg:block"><DesktopGears {...props} /></div>
      <div className="hidden md:block lg:hidden"><TabletGears {...props} /></div>
      <div className="block md:hidden"><MobileGears {...props} /></div>
    </section>
  );
}
