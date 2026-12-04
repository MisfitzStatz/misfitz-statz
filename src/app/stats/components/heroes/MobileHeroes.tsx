import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import {
  formatHeroDuration,
  getHeroExtractionRate,
  getHeroDisplayName,
  getGuaranteedEvery,
  type HeroPanelProps,
} from "./heroTypes";
import AffinityLevels from "./AffinityLevels";

function formatSeasonName(season: string) {
  if (season === "total") return "Total";
  return season.replace(/^Season_/, "").replace(/_/g, " ");
}

export default function MobileHeroes(props: HeroPanelProps) {
  const rate = getHeroExtractionRate(props.heroStats);
  const [showHeroes, setShowHeroes] = useState(true);

  return (
    <div className="w-full rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 p-4 text-left sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setShowHeroes((current) => !current)}
          className="flex min-w-0 flex-1 items-center justify-between text-left"
          aria-expanded={showHeroes}
        >
          <h2 className="text-xl font-bold text-white">Heroes</h2>
          {showHeroes ? (
            <ChevronUp size={20} className="ml-3 shrink-0 text-white/55" />
          ) : (
            <ChevronDown size={20} className="ml-3 shrink-0 text-white/55" />
          )}
        </button>
        <select
          value={props.selectedSeason}
          onChange={(event) => props.onSeasonChange(event.target.value)}
          className="h-10 min-w-0 max-w-[130px] border border-cyan-300/40 bg-[#111b2b] px-3 text-sm font-bold text-white outline-none transition hover:border-cyan-300/60 focus:border-cyan-300/80"
        >
          <option value="total">Total</option>
          {props.seasons.map((season) => (
            <option key={season} value={season}>{formatSeasonName(season)}</option>
          ))}
        </select>
      </div>

      {showHeroes && (
        <div>
      {props.isHistorySeason && !props.loggedIn ? (
        <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
          <p className="text-xl font-bold text-white">Login required</p>
          <p className="mt-2 text-sm text-white/60">Log in to view season statistics.</p>
        </div>
      ) : (
      <>
      <label htmlFor="mobile-hero-select" className="mb-2 mt-5 block text-xs font-bold uppercase tracking-wide text-cyan-200/80">
        Select Misfit
      </label>
      <select
        id="mobile-hero-select"
        value={props.selectedHero.id}
        onChange={(event) => props.onHeroChange(event.target.value)}
        className="h-10 w-full border border-white/10 bg-[#0d1725] px-3 text-sm text-white/90 outline-none hover:border-white/20 focus:border-cyan-300/40"
      >
        {props.heroes.map((hero) => (
          <option key={hero.id} value={hero.id}>
            {getHeroDisplayName(hero.name)}
          </option>
        ))}
      </select>

      <div className="mt-5 flex items-center gap-4">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden">
          <img
            key={props.profilePicture}
            src={props.profilePicture}
            alt="Hero profile picture"
            className="h-full w-full object-contain"
            onError={(event) => { event.currentTarget.style.display = "none"; }}
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm text-white/70">Level <strong className="text-white">{(props.selectedHero.stats.level ?? 0)}</strong></p>
          <p className="mt-1 text-sm text-white/70">Playtime <strong className="text-white">{formatHeroDuration((props.heroStats ? props.heroStats.time * 60 : undefined))}</strong></p>
        </div>
      </div>

      <section className="mt-6">
        <h3 className="border-b border-cyan-300/25 pb-2 text-base font-bold text-white">Performance</h3>
        <div className="mt-4 grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4">
          <div
            className="relative h-[88px] w-[88px] rounded-full"
            style={{ background: rate === null ? "rgba(255,255,255,0.1)" : `conic-gradient(#7CFF00 0deg ${rate * 3.6}deg, #ef4444 ${rate * 3.6}deg 360deg)` }}
          >
            <div className="absolute inset-[5px] rounded-full bg-[#111b2b]" />
            <div className="absolute inset-0 flex items-center justify-center text-base font-black text-white">
              {rate === null ? "—" : `${rate}%`}
            </div>
          </div>
          <div className="min-w-0 space-y-3">
            <div className="flex justify-between gap-2 text-sm"><span className="text-white/60">Games Played</span><strong className="text-white">{props.heroStats?.games ?? "—"}</strong></div>
            <div className="flex justify-between gap-2 text-sm"><span className="text-white/60">Extractions</span><strong className="text-white">{props.heroStats?.extracted ?? "—"}</strong></div>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <h3 className="border-b border-cyan-300/25 pb-2 text-base font-bold text-white">Relic Affinity</h3>
        <p className="mt-3 text-sm font-semibold text-white/75">
          Guaranteed every: <span className="text-lg font-black text-white">{getGuaranteedEvery((props.selectedHero.stats.level ?? 0))}</span>
        </p>
        <AffinityLevels level={(props.selectedHero.stats.level ?? 0)} />
        <h3 className="mt-5 text-sm font-bold text-white">Relics Collected This Season</h3>
        <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white/45">Coming Soon</p>
      </section>
      </>
      )}
        </div>
      )}
    </div>
  );
}
