"use client";

import { useMemo, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import type { StatsResponse } from "@/app/stats/types/stats";
import DesktopRelics from "./DesktopRelics";
import TabletRelics from "./TabletRelics";
import MobileRelics from "./MobileRelics";

interface RelicsProps { data: StatsResponse; }

export default function Relics({ data }: RelicsProps) {
  const { loggedIn } = useAuth();
  const [selectedSeason, setSelectedSeason] = useState("total");
  const seasons = useMemo(() => Object.keys((data as any).seasons ?? {}), [data]);
  const relicSeasonList = (data.relics as any).seasons ?? [];
  const currentSeasonId = relicSeasonList[relicSeasonList.length - 1]?.seasonId ?? seasons[0] ?? null;
  const displayedSeasonId = selectedSeason === "total" ? currentSeasonId : selectedSeason;

  const nestedSeasonRelics = displayedSeasonId
    ? (data as any).seasons?.[displayedSeasonId]?.relics
    : null;
  const publicSeasonRelics = relicSeasonList.find((season: any) => season.seasonId === displayedSeasonId);
  const selectedSeasonData = nestedSeasonRelics && Object.keys(nestedSeasonRelics).length > 0
    ? nestedSeasonRelics
    : publicSeasonRelics ?? nestedSeasonRelics ?? {};

  // Current season remains public. Other seasons require a real login.
  const isLocked = Boolean(displayedSeasonId && displayedSeasonId !== currentSeasonId && !loggedIn);

  const props = {
    data,
    seasons,
    selectedSeason,
    onSeasonChange: setSelectedSeason,
    displayedSeasonId,
    selectedSeasonData,
    isLocked,
  };

  return (
    <section className="mt-10 w-full">
      <div className="hidden lg:block"><DesktopRelics {...props} /></div>
      <div className="hidden md:block lg:hidden"><TabletRelics {...props} /></div>
      <div className="block md:hidden"><MobileRelics {...props} /></div>
    </section>
  );
}
