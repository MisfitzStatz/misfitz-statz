"use client";

import Image from "next/image";
import type { HeroStats } from "@/app/stats/types/stats";
import {
  formatHeroDuration,
  getHeroDisplayName,
  getGuaranteedEvery,
  type HeroPanelProps,
} from "./heroTypes";
import AffinityLevels from "./AffinityLevels";
import { getSeasonDisplayName } from "@/app/stats/utils/seasonNames";

function getNumber(value: number | null | undefined): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function getHeroValues(props: HeroPanelProps) {
  const stats: Partial<HeroStats> = props.heroStats ?? {};
  const games = getNumber(stats.games);
  const extractions = getNumber(stats.extracted);
  const deaths = games - extractions;
  const playerKills = getNumber(stats.playerKilled);
  const scoreValue = getNumber(stats.score);
  const score = scoreValue < 3 ? 0 : Math.round(scoreValue);
  const extractionRate = games > 0 ? (extractions / games) * 100 : 0;
  const kd = deaths > 0 ? playerKills / deaths : playerKills > 0 ? Infinity : 0;
  const level = getNumber(props.selectedHero.stats.level);

  return {
    games,
    extractions,
    deaths,
    playerKills,
    score,
    extractionRate,
    kd,
    level,
    kills: getNumber(stats.kills),
    started: getNumber(stats.started),
    teamUps: getNumber(stats.teamUps),
    botsKilled: getNumber(stats.botsKilled),
    playtime: formatHeroDuration(getNumber(stats.time) * 60),
  };
}

function HeroStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex min-w-0 items-baseline justify-between gap-4 border-b border-white/5 py-3 last:border-0">
      <span className="min-w-0 text-sm font-semibold text-white/75">{label}</span>
      <span className="shrink-0 text-right text-base font-bold tabular-nums text-white">
        {typeof value === "number" ? value.toLocaleString("en-US") : value}
      </span>
    </div>
  );
}

function HeroPicker({ props, id }: { props: HeroPanelProps; id: string }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-bold uppercase tracking-wide text-cyan-200/80">
        Select Misfit
      </label>
      <select
        id={id}
        value={props.selectedHero.id}
        onChange={(event) => props.onHeroChange(event.target.value)}
        className="h-10 w-full border border-white/10 bg-[#0d1725] px-3 text-sm text-white/90 outline-none transition hover:border-white/20 focus:border-cyan-300/40"
      >
        {props.heroes.map((hero) => (
          <option key={hero.id} value={hero.id}>{getHeroDisplayName(hero.name)}</option>
        ))}
      </select>
    </div>
  );
}

function HeroPortrait({ props, height }: { props: HeroPanelProps; height: string }) {
  return (
    <div className={`mt-4 flex ${height} items-center justify-center overflow-hidden`}>
      <Image
        src={props.profilePicture}
        alt={getHeroDisplayName(props.selectedHero.name)}
        width={240}
        height={240}
        className="h-full max-h-full w-auto max-w-full object-contain"
      />
    </div>
  );
}

function SeasonSelect({ props }: { props: HeroPanelProps }) {
  return (
    <select
      value={props.selectedSeason}
      onChange={(event) => props.onSeasonChange(event.target.value)}
      className="h-10 min-w-[170px] border border-cyan-300/40 bg-[#111b2b] px-4 text-sm font-bold uppercase tracking-wide text-white outline-none transition hover:border-cyan-300/60 focus:border-cyan-300/80"
    >
      <option value="total">Total</option>
      {props.seasons.map((season) => (
        <option key={season} value={season}>{getSeasonDisplayName(season)}</option>
      ))}
    </select>
  );
}

function HeroGeneral({ props, pickerId, portraitHeight }: {
  props: HeroPanelProps;
  pickerId: string;
  portraitHeight: string;
}) {
  const values = getHeroValues(props);
  return (
    <>
      <HeroPicker props={props} id={pickerId} />
      <HeroPortrait props={props} height={portraitHeight} />
      <HeroStat label="Level" value={values.level} />
      <div className="border-b border-white/5 py-3">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-white/75">Relic Affinity</span>
          <span className="text-sm font-bold text-white">
            Guaranteed every: {getGuaranteedEvery(values.level)}
          </span>
        </div>
        <AffinityLevels level={values.level} />
      </div>
    </>
  );
}

function HeroPerformance({ props, includeScore = true }: {
  props: HeroPanelProps;
  includeScore?: boolean;
}) {
  const values = getHeroValues(props);
  return (
    <section className="min-w-0">
      <h3 className="border-b border-cyan-300/30 pb-3 text-xl font-bold text-white">Performance</h3>
      <div className="mt-4">
        <HeroStat label="Playtime" value={values.playtime} />
        <HeroStat label="Games Played" value={values.games} />
        <HeroStat label="Extractions" value={values.extractions} />
        <HeroStat label="Deaths" value={values.deaths} />
        <HeroStat label="Kills" value={values.kills} />
        <HeroStat label="Player Kills" value={values.playerKills} />
        <HeroStat label="Team Ups" value={values.teamUps} />
        <HeroStat label="Bots Killed" value={values.botsKilled} />
        {includeScore && <HeroStat label="Score" value={values.score} />}
      </div>
    </section>
  );
}

function HeroDonut({ title, value, percentage, greenLabel, redLabel }: {
  title: string;
  value: string;
  percentage: number;
  greenLabel: string;
  redLabel: string;
}) {
  const safe = Math.max(0, Math.min(100, Number.isFinite(percentage) ? percentage : 0));
  const background = `conic-gradient(#7CFF00 0% ${safe}%, #ef4444 ${safe}% 100%)`;
  return (
    <div className="flex min-w-0 items-center justify-between gap-4 py-3">
      <h3 className="min-w-0 flex-1 text-left text-lg font-bold text-white">{title}</h3>
      <div className="relative h-28 w-28 shrink-0 rounded-full" style={{ background }}>
        <div className="absolute inset-[5px] rounded-full bg-[#111b2b]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-white">{value}</span>
        </div>
      </div>
    </div>
  );
}

function HeroCharts({ props, direction = "column" }: {
  props: HeroPanelProps;
  direction?: "column" | "row";
}) {
  const values = getHeroValues(props);
  const kdTotal = values.playerKills + values.deaths;
  const kdShare = kdTotal > 0 ? (values.playerKills / kdTotal) * 100 : 0;
  const kdText = Number.isFinite(values.kd) ? values.kd.toFixed(2) : "∞";

  return (
    <div className={direction === "row" ? "grid grid-cols-2 gap-5" : "flex flex-col gap-7"}>
      <HeroDonut
        title="K/D"
        value={kdText}
        percentage={kdShare}
        greenLabel="Player Kills"
        redLabel="Deaths"
      />
      <HeroDonut
        title="Extraction Rate"
        value={`${Math.round(values.extractionRate)}%`}
        percentage={values.extractionRate}
        greenLabel="Extracted"
        redLabel="Not extracted"
      />
    </div>
  );
}

function LoginRequired() {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
      <Image src="/goldengoose.png" alt="Golden Goose" width={150} height={150} className="mb-5 object-contain" />
      <h3 className="text-xl font-bold text-white">Login required</h3>
      <p className="mt-2 text-base text-white/60">Log in to view season statistics.</p>
    </div>
  );
}

export default function TabletHeroes(props: HeroPanelProps) {
  const values = getHeroValues(props);
  const kdTotal = values.playerKills + values.deaths;
  const kdShare = kdTotal > 0 ? (values.playerKills / kdTotal) * 100 : 0;
  const kdText = Number.isFinite(values.kd) ? values.kd.toFixed(2) : "∞";

  return (
    <div className="w-full rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-6 py-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-white">Heroes</h2>
        <SeasonSelect props={props} />
      </div>
      {props.isHistorySeason && !props.loggedIn ? (
        <LoginRequired />
      ) : (
        <div className="grid grid-cols-2 items-start gap-6">
          <section className="min-w-0">
            <h3 className="mb-4 border-b border-cyan-300/30 pb-3 text-xl font-bold text-white">General</h3>
            <HeroGeneral props={props} pickerId="tablet-hero-select" portraitHeight="h-36" />
            <HeroStat label="Score" value={values.score} />
            <div className="mt-6">
              <HeroDonut
                title="Kill/Death ratio"
                value={kdText}
                percentage={kdShare}
                greenLabel="Player Kills"
                redLabel="Deaths"
              />
            </div>
          </section>

          <section className="min-w-0 border-l border-cyan-300/25 pl-6">
            <HeroPerformance props={props} includeScore={false} />
            <div className="mt-6">
              <HeroDonut
                title="Extraction Rate"
                value={`${Math.round(values.extractionRate)}%`}
                percentage={values.extractionRate}
                greenLabel="Extracted"
                redLabel="Not extracted"
              />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
