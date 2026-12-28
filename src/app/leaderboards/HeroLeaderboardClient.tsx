"use client";

import { useEffect, useMemo, useState } from "react";
import { API_URL, apiFetch } from "@/lib/api";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";
import ReportModal from "@/components/ReportModal";
import LeaderboardPhone from "./LeaderboardPhone";
import LeaderboardDesktop from "./LeaderboardDesktop";
import type { LeaderboardEntry, LeaderboardResponse } from "./LeaderboardTypes";

const HEROES = [
  { id: "ray", name: "Ray", image: "ray.png" },
  { id: "rush", name: "Rush", image: "rush.png" },
  { id: "beat", name: "Beat", image: "beat.png" },
  { id: "gloss", name: "Gloss", image: "gloss.png" },
  { id: "shade", name: "Shade", image: "shade.png" },
  { id: "flamey", name: "Drip", image: "drip.png" },
  { id: "shadow", name: "Fera", image: "fera.png" },
] as const;

const SEASONS = [
  { id: "all-time", label: "All-Time" },
  { id: "genesis", label: "Genesis" },
] as const;

function hasHeroLeaderboardAccess() {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((part) => {
    const [name, ...valueParts] = part.trim().split("=");
    return name === "hero_leaderboards" && valueParts.join("=").trim() === "true";
  });
}

function formatValue(_category: string, value: number) {
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export default function HeroLeaderboardClient() {
  const [access, setAccess] = useState<boolean | null>(null);
  const [heroId, setHeroId] = useState<(typeof HEROES)[number]["id"]>("ray");
  const [seasonId, setSeasonId] = useState<(typeof SEASONS)[number]["id"]>("all-time");
  const [showScoreGuide, setShowScoreGuide] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<LeaderboardEntry | null>(null);

  useEffect(() => {
    setAccess(hasHeroLeaderboardAccess());
  }, []);

  useEffect(() => {
    if (access !== true) {
      setLeaderboard(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function loadLeaderboard() {
      setLoading(true);
      setError("");
      setLeaderboard(null);

      try {
        const endpoint =
          `${API_URL}/api/leaderboard/hero:${heroId}?season=${encodeURIComponent(seasonId)}`;
        const response = await apiFetch(endpoint, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(
            response.status === 400
              ? "This hero leaderboard is not available for the selected season."
              : "An error occurred while fetching the hero leaderboard."
          );
        }

        const result = await readApiResponse<LeaderboardResponse>(response);
        if (!response.ok || !isApiCode(result, 600) || !result.content) {
          throw new Error("Could not load hero leaderboard.");
        }

        const content = result.content as LeaderboardResponse | LeaderboardEntry[];
        setLeaderboard(
          Array.isArray(content)
            ? { category: `hero:${heroId}`, count: content.length, data: content }
            : content
        );
      } catch (caught) {
        if (caught instanceof Error && caught.name === "AbortError") return;
        console.error(caught);
        setError("No data for this hero leaderboard is currently available.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadLeaderboard();
    return () => controller.abort();
  }, [access, heroId, seasonId]);

  const lastUpdated = useMemo(() => {
    if (!leaderboard?.data.length) return null;
    return leaderboard.data.reduce(
      (latest, entry) => Math.max(latest, entry.updated_at || 0),
      0
    );
  }, [leaderboard]);

  function openReport(player: LeaderboardEntry) {
    setSelectedPlayer(player);
    setShowReportModal(true);
  }

  function closeReport() {
    setSelectedPlayer(null);
    setShowReportModal(false);
  }

  const viewProps = leaderboard
    ? {
        data: leaderboard.data,
        category: leaderboard.category,
        formatValue,
        onReport: openReport,
      }
    : null;

  const selectedHero = HEROES.find((hero) => hero.id === heroId) ?? HEROES[0];

  if (access === null) {
    return (
      <main className="min-h-screen bg-[#08111f] px-6 py-10 text-white">
        <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-slate-900 p-6 text-center text-slate-300">
          Loading access...
        </div>
      </main>
    );
  }

  if (!access) {
    return (
      <main className="min-h-screen bg-[#08111f] px-6 py-10 text-white">
        <div
          role="alert"
          className="mx-auto max-w-5xl rounded-2xl border p-6 text-center text-sm text-amber-200"
          style={{
            borderColor: "rgba(251, 191, 36, 0.65)",
            backgroundColor: "rgba(251, 191, 36, 0.14)",
          }}
        >
          Hero leaderboards are currently in development. Get early access by logging in and enable it through settings.
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="min-h-screen bg-[#08111f] px-4 py-8 text-white sm:px-6 sm:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-col items-center gap-5">
            <h1 className="text-center text-4xl font-bold">
              {selectedHero.name} Leaderboard
            </h1>

            <div className="flex w-full flex-col justify-center gap-3 md:flex-row md:items-end">
              <div className="flex w-full min-w-0 items-end gap-3 md:w-auto">
                <button
                  type="button"
                  onClick={() => setShowScoreGuide((current) => !current)}
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/40 text-xl font-bold text-white transition hover:bg-white/10"
                  title="How to get a higher score"
                  aria-label="How to get a higher score"
                  aria-expanded={showScoreGuide}
                >
                  ?
                </button>

                <label className="flex min-w-0 flex-1 flex-col gap-2 text-sm text-slate-400 md:w-64 md:flex-none">
                  Hero
                  <select
                    value={heroId}
                    onChange={(event) => setHeroId(event.target.value as typeof heroId)}
                    className="h-14 w-full rounded-2xl border border-white/10 bg-slate-900 px-5 text-white outline-none focus:border-lime-400"
                  >
                    {HEROES.map((hero) => (
                      <option key={hero.id} value={hero.id}>{hero.name}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex w-full flex-col gap-2 text-sm text-slate-400 md:w-48 md:flex-none">
                Season
                <select
                  value={seasonId}
                  onChange={(event) => setSeasonId(event.target.value as typeof seasonId)}
                  className="h-14 w-full rounded-2xl border border-white/10 bg-slate-900 px-5 text-white outline-none focus:border-lime-400"
                >
                  {SEASONS.map((season) => (
                    <option key={season.id} value={season.id}>{season.label}</option>
                  ))}
                </select>
              </label>
            </div>

            {showScoreGuide && (
              <div className="w-full max-w-2xl rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5 text-left">
                <h2 className="mb-4 text-lg font-bold text-cyan-300">
                  How to get a higher score
                </h2>
                <div className="space-y-2 text-sm text-white/70">
                  <p><strong className="text-white">Player K/D:</strong> Get more player kills while avoiding deaths. Only player kills count toward K/D, not total kills.</p>
                  <p><strong className="text-white">Extraction rate:</strong> Extract successfully in a high percentage of your matches with that hero.</p>
                  <p><strong className="text-white">Combat:</strong> Player kills count fully. Bot kills count only half as much.</p>
                  <p><strong className="text-white">Games per hour:</strong> Complete more matches per hour. Long playtime with few matches lowers efficiency.</p>
                  <p><strong className="text-white">TeamUps:</strong> TeamUps exceeding your player kills reduce your score.</p>
                  <p><strong className="text-white">Deaths:</strong> Keep deaths low. More deaths reduce your score.</p>
                  <p><strong className="text-white">Playtime:</strong> More playtime gives a small bonus, but it is deliberately limited.</p>
                  <p><strong className="text-white">Hero level:</strong> Level has only a minimal influence, so lower-level heroes are not heavily disadvantaged.</p>
                </div>
              </div>
            )}
          </div>

          {loading ? (
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center text-slate-300">
              Loading leaderboard...
            </div>
          ) : error ? (
            <div role="alert" className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-center text-red-300">
              {error}
            </div>
          ) : !leaderboard || !viewProps ? (
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center text-slate-300">
              No data for this leaderboard is currently available.
            </div>
          ) : (
            <>
              <div className="block md:hidden">
                <LeaderboardPhone {...viewProps} />
              </div>
              <div className="hidden md:block">
                <LeaderboardDesktop {...viewProps} />
              </div>
              {lastUpdated !== null && lastUpdated > 0 && (
                <div className="mt-10 text-center text-sm text-slate-400">
                  Last updated {new Date(lastUpdated).toLocaleString()}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {showReportModal && selectedPlayer && (
        <ReportModal
          open={showReportModal}
          playerId={selectedPlayer.player_id.replace("Player:", "")}
          playerName={selectedPlayer.player_name}
          onClose={closeReport}
        />
      )}
    </>
  );
}
