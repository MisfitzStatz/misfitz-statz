import type { CSSProperties } from "react";
import {
  formatHeroDuration,
  getHeroExtractionRate,
  getHeroDisplayName,
  getGuaranteedEvery,
  type HeroPanelProps,
} from "./heroTypes";
import AffinityLevels from "./AffinityLevels";

function HeroPicker({ props }: { props: HeroPanelProps }) {
  return (
    <div>
      <label htmlFor="desktop-hero-select" className="mb-2 block text-left text-sm font-bold uppercase tracking-wider text-cyan-200/80">Select Misfit</label>
      <select id="desktop-hero-select" value={props.selectedHero.id} onChange={(event) => props.onHeroChange(event.target.value)} className="h-10 w-full border border-white/10 bg-[#0d1725] px-3 text-sm font-medium text-white/90 outline-none transition hover:border-white/20 focus:border-cyan-300/40">
        {props.heroes.map((hero) => <option key={hero.id} value={hero.id}>{getHeroDisplayName(hero.name)}</option>)}
      </select>
    </div>
  );
}

function HeroPortrait({ profilePicture }: { profilePicture: string }) {
  return (
    <div className="mt-4 flex h-44 items-center justify-center overflow-hidden">
      <img key={profilePicture} src={profilePicture} alt="Hero profile picture" className="h-full w-full object-contain" onError={(event) => { event.currentTarget.style.display = "none"; }} />
    </div>
  );
}

function ExtractionChart({ rate }: { rate: number | null }) {
  const percentage = rate === null ? 0 : Math.max(0, Math.min(100, rate));
  const style: CSSProperties = {
    background: rate === null ? "conic-gradient(rgba(255,255,255,0.12) 0deg 360deg)" : `conic-gradient(#7CFF00 0deg ${percentage * 3.6}deg, #ef4444 ${percentage * 3.6}deg 360deg)`,
  };
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-36 w-36 rounded-full" style={style}>
        <div className="absolute inset-[7px] rounded-full bg-[#111b2b]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-white">{rate === null ? "—" : `${percentage}%`}</span>
          <span className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/50">Extracted</span>
        </div>
      </div>
      <div className="mt-3 flex gap-4 text-xs text-white/55">
        <span><i className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#7CFF00]" />Extracted</span>
        <span><i className="mr-1.5 inline-block h-2 w-2 rounded-full bg-red-500" />Not extracted</span>
      </div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/5 py-3 last:border-0">
      <span className="text-sm font-semibold text-white/75">{label}</span>
      <span className="text-right text-lg font-bold tabular-nums text-white">{typeof value === "number" ? value.toLocaleString("en-US") : value}</span>
    </div>
  );
}

function formatSeasonName(season: string) {
  if (season === "total") return "Total";
  return season.replace(/^Season_/, "").replace(/_/g, " ");
}

export default function DesktopHeroes(props: HeroPanelProps) {
  const rate = getHeroExtractionRate(props.heroStats);
  return (
    <div className="w-full rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-10 py-9">
      <div className="mb-8 flex items-center justify-between gap-6">
        <h2 className="text-left text-2xl font-bold text-white">Heroes</h2>
        <select value={props.selectedSeason} onChange={(event) => props.onSeasonChange(event.target.value)} className="h-11 min-w-[190px] border border-cyan-300/40 bg-[#111b2b] px-5 text-sm font-bold uppercase tracking-wide text-white outline-none transition hover:border-cyan-300/60 focus:border-cyan-300/80">
          <option value="total">Total</option>
          {props.seasons.map((season) => <option key={season} value={season}>{formatSeasonName(season)}</option>)}
        </select>
      </div>
      {props.isHistorySeason && !props.loggedIn ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
          <p className="text-2xl font-bold text-white">Login required</p>
          <p className="mt-3 max-w-md text-lg text-white/60">Log in to view season statistics.</p>
        </div>
      ) : (
      <div className="grid grid-cols-[minmax(220px,0.8fr)_minmax(0,1.1fr)_minmax(230px,0.9fr)] gap-10">
        <section className="min-w-0">
          <HeroPicker props={props} />
          <HeroPortrait profilePicture={props.profilePicture} />
          <StatRow label="Level" value={(props.selectedHero.stats.level ?? 0)} />
          <StatRow label="Playtime" value={formatHeroDuration((props.heroStats ? props.heroStats.time * 60 : undefined))} />
        </section>
        <section className="min-w-0 border-l border-cyan-400/40 pl-10">
          <h3 className="border-b border-cyan-300/25 pb-3 text-lg font-bold text-white">Performance</h3>
          <div className="mt-6"><ExtractionChart rate={rate} /></div>
          <div className="mt-6">
            <StatRow label="Games Played" value={props.heroStats?.games ?? "—"} />
            <StatRow label="Extractions" value={props.heroStats?.extracted ?? "—"} />
          </div>
        </section>
        <section className="min-w-0 border-l border-cyan-400/40 pl-10">
          <h3 className="border-b border-cyan-300/25 pb-3 text-lg font-bold text-white">Relic Affinity</h3>
          <p className="mt-4 text-sm font-semibold text-white/75">Guaranteed relic every: <span className="text-lg font-black text-white">{getGuaranteedEvery((props.selectedHero.stats.level ?? 0))}</span></p>
          <AffinityLevels level={(props.selectedHero.stats.level ?? 0)} />
          <h3 className="mt-7 border-b border-cyan-300/25 pb-3 text-lg font-bold text-white">Relics Collected This Season</h3>
          <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-white/45">Coming Soon</p>
        </section>
      </div>
      )}
    </div>
  );
}
