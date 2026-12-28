"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import StatsSearch from "@/app/stats/components/StatsSearch";
import { API_URL, apiFetch } from "@/lib/api";

interface TopFiveEntry {
  playername: string;
  punkte: number | string;
  playerId?: string;
}

interface TopFiveCache {
  playtime: TopFiveEntry[] | null;
  extractor: TopFiveEntry[] | null;
}

const EMPTY_CACHE: TopFiveCache = {
  playtime: null,
  extractor: null,
};

function readTopFive(key: string): TopFiveEntry[] | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    const entries = parsed
      .filter((entry): entry is TopFiveEntry => {
        if (typeof entry !== "object" || entry === null) return false;
        const item = entry as Record<string, unknown>;
        return (
          typeof item.playername === "string" &&
          (typeof item.punkte === "number" || typeof item.punkte === "string") &&
          (item.playerId === undefined || typeof item.playerId === "string")
        );
      })
      .slice(0, 5);

    return entries.length > 0 ? entries : null;
  } catch {
    return null;
  }
}

function formatPoints(value: number | string, category: "playtime" | "extractor"): string {
  const numericValue = typeof value === "number" ? value : Number(value);

  if (Number.isFinite(numericValue)) {
    if (category === "playtime") {
      const totalMinutes = Math.floor(Math.max(0, numericValue) / 60);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
    }

    return numericValue.toLocaleString();
  }

  return String(value);
}

interface TopFiveCardProps {
  title: string;
  href: string;
  entries: TopFiveEntry[] | null;
  category: "playtime" | "extractor";
}

function TopFiveCard({
  title,
  href,
  entries,
  category,
}: TopFiveCardProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#101c2b] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link
          href={href}
          className="text-lg font-bold text-white transition-colors hover:text-lime-400 sm:text-xl"
        >
          {title}
        </Link>
      </div>

      {entries ? (
        <ol className="space-y-2">
          {entries.slice(0, 5).map((entry, index) => {
            const rank = index + 1;
            const rankStyle =
              rank === 1
                ? "border-2 border-yellow-400 bg-yellow-500/10"
                : rank === 2
                  ? "border-2 border-gray-300 bg-gray-300/10"
                  : rank === 3
                    ? "border-2 border-orange-400 bg-orange-500/10"
                    : "border border-slate-700 bg-slate-900";

            const playerId = entry.playerId?.replace("Player:", "");
            const playerName = playerId ? (
              <Link
                href={`/stats/#${playerId}`}
                className="truncate text-sm font-semibold text-white transition-colors hover:text-lime-400 sm:text-base"
              >
                {entry.playername}
              </Link>
            ) : (
              <span className="truncate text-sm font-semibold text-white sm:text-base">
                {entry.playername}
              </span>
            );

            return (
              <li
                key={`${entry.playerId ?? entry.playername}-${rank}`}
                className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 ${rankStyle}`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="w-7 shrink-0 text-center text-lg font-bold tabular-nums">
                    {rank <= 3 ? rank : `#${rank}`}
                  </span>
                  {playerName}
                </div>
                <span className="shrink-0 text-right text-sm font-bold tabular-nums text-white/80 sm:text-base">
                  {formatPoints(entry.punkte, category)}
                </span>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="rounded-xl border border-white/10 bg-[#0b1220] px-4 py-5 text-center text-sm text-white/45">
          Leaderboard couldn't load. Visit leaderboards instead.
        </p>
      )}
    </section>
  );
}

export default function Home() {
  const router = useRouter();
  const [topFive, setTopFive] = useState<TopFiveCache>(EMPTY_CACHE);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    // Sofort vorhandene Werte anzeigen, während die API aktualisiert wird.
    setTopFive({
      playtime: readTopFive("top5-playtime"),
      extractor: readTopFive("top5-extractor"),
    });

    async function loadHomeTop() {
      try {
        const loadCategory = async (category: "playtime" | "relics_extracted") => {
          const response = await apiFetch(
            `${API_URL.replace(/\/$/, "")}/api/leaderboard/${category}?season=all-time`,
            {
              method: "GET",
              credentials: "include",
              cache: "no-store",
              signal: controller.signal,
            }
          );

          if (!response.ok) {
            throw new Error(`${category} leaderboard request failed: HTTP ${response.status}`);
          }

          const result: unknown = await response.json();
          if (typeof result !== "object" || result === null) {
            throw new Error(`${category} leaderboard response is corrupted.`);
          }

          const payload = result as {
            code?: unknown;
            content?: unknown;
          };

          if (payload.code !== 600 || payload.content == null) {
            throw new Error(`${category} leaderboard could not be loaded (API code ${String(payload.code)}).`);
          }

          const content = payload.content;
          const entries = Array.isArray(content)
            ? content
            : typeof content === "object" && content !== null &&
                Array.isArray((content as { data?: unknown }).data)
              ? (content as { data: unknown[] }).data
              : null;

          if (!entries) {
            throw new Error(`${category} leaderboard data is invalid.`);
          }

          return entries
            .filter((entry): entry is Record<string, unknown> => {
              return typeof entry === "object" && entry !== null;
            })
            .filter((entry) => {
              return (
                typeof entry.player_name === "string" &&
                (typeof entry.value === "number" || typeof entry.value === "string")
              );
            })
            .slice(0, 5)
            .map((entry) => ({
              playername: entry.player_name as string,
              punkte: entry.value as number | string,
              playerId: typeof entry.player_id === "string" ? entry.player_id : undefined,
            }));
        };

        const [playtimeResult, extractorResult] = await Promise.allSettled([
          loadCategory("playtime"),
          loadCategory("relics_extracted"),
        ]);

        if (!active) return;

        const nextTopFive: TopFiveCache = {
          playtime: playtimeResult.status === "fulfilled" && playtimeResult.value.length > 0
            ? playtimeResult.value
            : null,
          extractor: extractorResult.status === "fulfilled" && extractorResult.value.length > 0
            ? extractorResult.value
            : null,
        };

        if (playtimeResult.status === "rejected") {
          console.error("[Homepage] Failed to load playtime leaderboard:", playtimeResult.reason);
        }
        if (extractorResult.status === "rejected") {
          console.error("[Homepage] Failed to load relic extractor leaderboard:", extractorResult.reason);
        }

        setTopFive(nextTopFive);

        try {
          if (nextTopFive.playtime) {
            localStorage.setItem("top5-playtime", JSON.stringify(nextTopFive.playtime));
          } else {
            localStorage.removeItem("top5-playtime");
          }

          if (nextTopFive.extractor) {
            localStorage.setItem("top5-extractor", JSON.stringify(nextTopFive.extractor));
          } else {
            localStorage.removeItem("top5-extractor");
          }
        } catch {
          // API data remains usable when localStorage is unavailable.
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        console.error("[Homepage] Failed to load home leaderboards:", error);
        // Keep cached values visible as a fallback.
      }
    }
    void loadHomeTop();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  function handleSearch(playerId: string) {
    router.push(`/stats/#${playerId}`);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-white select-none">
      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-5 py-8 text-center sm:px-6 sm:py-10">
        <div className="relative w-full">
          <h1 className="relative z-10 mb-10 whitespace-nowrap text-4xl font-black uppercase tracking-wider leading-tight sm:text-5xl md:text-6xl">
            <span className="text-white">MISFITZ </span>
            <span className="bg-gradient-to-r from-[#7CFF00] to-[#00D9FF] bg-clip-text text-transparent">STATZ</span>
          </h1>
          <StatsSearch onSearch={handleSearch} />

          <p className="mt-7 text-sm text-white/45">
            By using MisfitzStatz you agree to our{" "}
            <Link
              href="/terms"
              className="text-[#7CFF00] underline underline-offset-4 transition-colors hover:text-white"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-[#00D9FF] underline underline-offset-4 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mx-auto mt-14 w-full max-w-6xl">
            <div className="mb-6 flex flex-col items-center gap-2">
              <h2 className="text-2xl font-bold uppercase tracking-wide sm:text-3xl">
                Leaderboards
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 text-left md:grid-cols-2">
              <TopFiveCard
                title="Highest Playtime"
                href="/leaderboards/playtime/all-time"
                entries={topFive.playtime}
                category="playtime"
              />

              <TopFiveCard
                title="Top Relic Extractors"
                href="/leaderboards/relics_extracted/all-time"
                entries={topFive.extractor}
                category="extractor"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
