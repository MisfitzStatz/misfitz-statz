"use client";

import { useEffect, useMemo, useState } from "react";
import type { StatsResponse } from "@/app/stats/types/stats";
import { useAuth } from "@/lib/AuthContext";
import DesktopHeroes from "./DesktopHeroes";
import TabletHeroes from "./TabletHeroes";
import MobileHeroes from "./MobileHeroes";
import { getHeroProfilePicture } from "./heroTypes";
import { getAvailableSeasons } from "@/app/stats/utils/seasons";

interface HeroesProps {
  data: StatsResponse;
}

export default function Heroes({ data }: HeroesProps) {
  const { loggedIn } = useAuth();
  const availableHeroes = data.heroes;
  const seasons = useMemo(
    () => getAvailableSeasons(data.matchstats.seasons),
    [data.matchstats.seasons],
  );
  const [selectedSeason, setSelectedSeason] = useState("total");
  const [selectedHeroId, setSelectedHeroId] = useState("");

  useEffect(() => {
    setSelectedHeroId(availableHeroes[0]?.id ?? "");
    // Reset the selected hero when the searched player changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.player.id]);

  const selectedHero =
    availableHeroes.find((hero) => hero.id === selectedHeroId) ??
    availableHeroes[0];

  if (!selectedHero) {
    return (
      <section className="mt-10 w-full rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-6 py-8 text-left">
        <h2 className="text-2xl font-bold text-white">Heroes</h2>
        <p className="mt-4 text-white/60">No unlocked heroes available for this player.</p>
      </section>
    );
  }

  const isHistorySeason = selectedSeason !== "total";
  const heroStats = isHistorySeason
    ? (data.matchstats.seasons?.[selectedSeason]?.heroes?.[selectedHero.id] as typeof selectedHero.stats | undefined) ?? null
    : selectedHero.stats;

  const props = {
    heroes: availableHeroes,
    profilePicture: getHeroProfilePicture(selectedHero.name),
    selectedHero,
    seasons,
    selectedSeason,
    onHeroChange: setSelectedHeroId,
    onSeasonChange: setSelectedSeason,
    loggedIn,
    isHistorySeason,
    heroStats,
  };

  return (
    <section className="mt-10 w-full">
      <div className="hidden lg:block">
        <DesktopHeroes {...props} />
      </div>
      <div className="hidden md:block lg:hidden">
        <TabletHeroes {...props} />
      </div>
      <div className="block md:hidden">
        <MobileHeroes {...props} />
      </div>
    </section>
  );
}
