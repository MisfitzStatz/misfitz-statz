"use client";
import { API_URL, apiFetch } from "@/lib/api";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import ReportModal from "@/components/ReportModal";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";
import LeaderboardPhone from "./LeaderboardPhone";
import LeaderboardDesktop from "./LeaderboardDesktop";
import HeroLeaderboardClient from "./HeroLeaderboardClient";
import type { LeaderboardEntry, LeaderboardResponse } from "./LeaderboardTypes";

const CATEGORIES = [
  { id: "relics_extracted", label: "Top Relic Extractors" },
  { id: "deaths", label: "Most Deaths" },
  { id: "playtime", label: "Highest Playtime" },
  { id: "worldbosses", label: "World Bosses Killed" },
  { id: "kills", label: "Top Killer" },
  { id: "bounty", label: "Top Bounty Hunter" },
] as const;

const SEASONS = [
  { id: "all-time", label: "All-Time" },
  { id: "genesis", label: "Genesis" },
] as const;

const removed: string[] = ["biggest_extraction", "bounty"];

const CATEGORY_ALIASES: Record<string, string> = {
  relics: "relics_extracted",
  kills: "kills",
};

function normalizeCategory(value?: string) {
  if (!value) return "relics_extracted";
  const normalized = CATEGORY_ALIASES[value.toLowerCase()] ?? value.toLowerCase();
  return CATEGORIES.some((category) => category.id === normalized) ? normalized : null;
}

function normalizeSeason(value?: string) {
  if (!value) return "all-time";
  const normalized = value.toLowerCase();
  return SEASONS.some((season) => season.id === normalized) ? normalized : null;
}

function formatValue(category: string, value: number) {
  if (category === "playtime") {
    const totalSeconds = Math.max(0, Math.floor(value));
    const hours = Math.floor(totalSeconds / 60);
    const minutes = Math.floor((totalSeconds % 60) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${seconds}s`;
    return `${seconds}s`;
  }
  return Number(value).toLocaleString();
}

export default function LeaderboardsClient() {
  const params = useParams<{ slug?: string[] }>();
  const router = useRouter();
  const slug = params?.slug ?? [];

  const category = normalizeCategory(slug[0]);
  const seasonId = normalizeSeason(slug[1]);
  const selectedCategory = category ?? "relics_extracted";
  const selectedSeason = seasonId ?? "all-time";

  const [leaderboard, setLeaderboard] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<LeaderboardEntry | null>(null);

  const categoryInfo = category ? CATEGORIES.find((item) => item.id === category) : undefined;
  const isRemoved = Boolean(category && removed.includes(category));
  const categoryUnavailableForSeason =
    selectedCategory === "biggest_extraction" && selectedSeason !== "all-time";

  useEffect(() => {
    if (slug[0] === "hero") return;

    if (!category || !seasonId) {
      if (slug.length > 0) {
        setLeaderboard(null);
        setError("Selected leaderboard not found.");
        setLoading(false);
      }
      return;
    }

    if (isRemoved) {
      setLeaderboard(null);
      setError("This leaderboard is currently disabled.");
      setLoading(false);
      return;
    }

    if (categoryUnavailableForSeason) {
      setLeaderboard(null);
      setError("This leaderboard is currently available for All-Time only.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function loadLeaderboard() {
      setLoading(true);
      setError("");
      setLeaderboard(null);

      try {
        const apiBase = API_URL;
        const endpoint =
          `${apiBase}/api/leaderboard/${selectedCategory}?season=${encodeURIComponent(selectedSeason)}`;

        const response = await apiFetch(endpoint, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(
            response.status === 400
              ? "This leaderboard is not available for the selected season."
              : "An error occurred while fetching the leaderboard."
          );
        }

        const result = await readApiResponse<LeaderboardResponse>(response);
        if (!response.ok || !isApiCode(result, 600) || !result.content) {
          throw new Error("Could not load leaderboard.");
        }

        const content = result.content as LeaderboardResponse | LeaderboardEntry[];
        setLeaderboard(
          Array.isArray(content)
            ? { category: selectedCategory, count: content.length, data: content }
            : content
        );
      } catch (caught) {
        if (caught instanceof Error && caught.name === "AbortError") return;
        console.error(caught);
        setError("No data for this leaderboard is currently available. Try again later.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadLeaderboard();
    return () => controller.abort();
  }, [
    category,
    seasonId,
    selectedCategory,
    selectedSeason,
    categoryUnavailableForSeason,
    isRemoved,
    slug.length,
    slug[0],
  ]);

  const lastUpdated = useMemo(() => {
    if (!leaderboard?.data.length) return null;
    return leaderboard.data.reduce(
      (latest, entry) => Math.max(latest, entry.updated_at || 0),
      0
    );
  }, [leaderboard]);

  function navigateTo(categoryId: string, season: string) {
    router.push(`/leaderboards/${categoryId}/${season}`);
  }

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

  if (slug[0] === "hero") {
    return <HeroLeaderboardClient />;
  }

  return (
    <>
      <main className="min-h-screen bg-[#08111f] px-6 py-10 text-white">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-col items-center gap-5">
            <h1 className="text-center text-4xl font-bold">
              {categoryInfo?.label ?? "Leaderboards"}
            </h1>

            <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
              <label className="flex flex-col gap-2 text-sm text-slate-400">
                Category
                <select
                  value={selectedCategory}
                  onChange={(event) => navigateTo(event.target.value, selectedSeason)}
                  className="min-w-64 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-lime-400"
                >
                  {CATEGORIES.filter((item) => !removed.includes(item.id)).map((item) => (
                    <option key={item.id} value={item.id}>{item.label}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2 text-sm text-slate-400">
                Season
                <select
                  value={selectedSeason}
                  onChange={(event) => {
                    const nextSeason = event.target.value;
                    const nextCategory =
                      selectedCategory === "biggest_extraction" && nextSeason !== "all-time"
                        ? "relics_extracted"
                        : selectedCategory;
                    navigateTo(nextCategory, nextSeason);
                  }}
                  className="min-w-48 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-lime-400"
                >
                  {SEASONS.map((item) => (
                    <option key={item.id} value={item.id}>{item.label}</option>
                  ))}
                </select>
              </label>
            </div>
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
