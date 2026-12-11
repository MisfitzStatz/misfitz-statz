"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { API_URL } from "@/lib/api";
import type { StatsResponse } from "../types/stats";
import { saveRecentSearch } from "@/app/stats/components/RecentSearches";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";
import { getCurrentAccount } from "@/lib/auth";
import { notifyAuthInvalid } from "@/lib/authEvents";
import { useAuth } from "@/lib/AuthContext";

const CACHE_DURATION = 15_000;
const CACHE_PREFIX = "misfitz_stats_response_v4:";
const LEGACY_CACHE_PREFIXES = ["misfitz_stats_response_v3:", "misfitz_stats_response_v2:"];
const GUEST_TOKEN = "00000000000000000000000000000000";
const PLAYER_ID_REGEX = /^[A-Za-z0-9]{9,12}$/;

interface CachedStatsResponse {
  playerId: string;
  accessScope: string;
  timestamp: number;
  data: StatsResponse;
}

interface ApiResponse {
  code: number;
  content: unknown;
}

interface UseStatsResult {
  data: StatsResponse | null;
  loading: boolean;
  error: string;
  searchById: (playerId: string) => Promise<void>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Validate the new response's required shape without changing any API data. */
function isStatsResponse(value: unknown): value is StatsResponse {
  if (!isRecord(value)) return false;
  if (!isRecord(value.player) || !isRecord(value.matchStats)) return false;
  if (!isRecord(value.gear) || !isRecord(value.relics) || !isRecord(value.seasons)) return false;
  if (!Array.isArray(value.heroes) || !Array.isArray(value.badges)) return false;

  return (
    typeof value.player.id === "string" &&
    typeof value.player.name === "string" &&
    typeof value.player.fameLevel === "number" &&
    typeof value.player.createdAt === "string" &&
    typeof value.matchStats.played === "number" &&
    typeof value.matchStats.extracted === "number" &&
    typeof value.gear.total === "number" &&
    typeof value.relics.totalOpened === "number"
  );
}

function getStorageKey(playerId: string, accessScope: string): string {
  return `${CACHE_PREFIX}${accessScope}:${playerId}`;
}

function removeLegacyCache(): void {
  try {
    for (let index = localStorage.length - 1; index >= 0; index -= 1) {
      const key = localStorage.key(index);
      if (key && LEGACY_CACHE_PREFIXES.some((prefix) => key.startsWith(prefix))) {
        localStorage.removeItem(key);
      }
    }
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
}

function getCachedResponse(
  playerId: string,
  accessScope: string
): StatsResponse | null {
  try {
    const key = getStorageKey(playerId, accessScope);
    const stored = localStorage.getItem(key);
    if (!stored) return null;

    const cached = JSON.parse(stored) as CachedStatsResponse;
    if (
      !cached ||
      cached.accessScope !== accessScope ||
      typeof cached.timestamp !== "number" ||
      !isStatsResponse(cached.data)
    ) {
      localStorage.removeItem(key);
      return null;
    }

    if (Date.now() - cached.timestamp >= CACHE_DURATION) {
      localStorage.removeItem(key);
      return null;
    }

    return cached.data;
  } catch {
    try {
      localStorage.removeItem(getStorageKey(playerId, "guest"));
      localStorage.removeItem(getStorageKey(playerId, "authenticated"));
    } catch {
      // Ignore storage cleanup errors.
    }
    return null;
  }
}

function saveCachedResponse(
  playerId: string,
  data: StatsResponse,
  accessScope: string
): void {
  const key = getStorageKey(playerId, accessScope);
  const timestamp = Date.now();
  const cached: CachedStatsResponse = { playerId, accessScope, timestamp, data };

  try {
    localStorage.setItem(key, JSON.stringify(cached));
  } catch {
    return;
  }

  window.setTimeout(() => {
    try {
      const stored = localStorage.getItem(key);
      if (!stored) return;
      const current = JSON.parse(stored) as CachedStatsResponse;
      if (current.timestamp === timestamp) localStorage.removeItem(key);
    } catch {
      // Ignore expired cache cleanup errors.
    }
  }, CACHE_DURATION);
}

export function useStats(): UseStatsResult {
  const { loggedIn, loading: authLoading } = useAuth();
  const [data, setData] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const requestSequence = useRef(0);

  useEffect(() => {
    if (authLoading || loggedIn) return;
    setData((current) => {
      if (!current) return current;
      return {
        ...current,
        seasons: {},
        relics: { ...current.relics, seasons: [] },
      };
    });
  }, [authLoading, loggedIn]);

  const searchById = useCallback(async (playerId: string) => {
    const requestId = ++requestSequence.current;
    const normalizedId = playerId.trim();

    if (!normalizedId) {
      setError("Please enter a Player ID.");
      setData(null);
      setLoading(false);
      return;
    }
    if (!PLAYER_ID_REGEX.test(normalizedId)) {
      setError("Invalid Player ID. Enter the ID without a prefix.");
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    removeLegacyCache();

    try {
      // Resolve the real HttpOnly-cookie session before reading the browser cache.
      // This prevents authenticated season data from ever being served to guests.
      const currentAccount = await getCurrentAccount();
      const accessScope = currentAccount ? `authenticated:${currentAccount.discordId}` : "guest";
      if (!currentAccount) notifyAuthInvalid();

      const cached = getCachedResponse(normalizedId, accessScope);
      if (cached !== null) {
        if (requestId !== requestSequence.current) return;
        saveRecentSearch(cached.player.id);
        setData(cached);
        window.history.replaceState(null, "", `/stats/#${normalizedId}`);
        return;
      }

      const response = await fetch(
        `${API_URL}/api/player/${encodeURIComponent(normalizedId)}`,
        {
          cache: "no-store",
          credentials: "include",
          headers: accessScope === "guest" ? { "X-Stats-Access": GUEST_TOKEN } : undefined,
        },
      );

      let json: ApiResponse;
      try {
        json = await readApiResponse<unknown>(response);
      } catch {
        throw new Error("Invalid response from the stats server.");
      }

      if (!response.ok || !isApiCode(json, 401)) {
        switch (json.code) {
          case 403: throw new Error("Player ID is private or blacklisted.");
          case 404: throw new Error("Player ID not found.");
          case 406: throw new Error("Please wait 5 seconds before searching again.");
          case 407: throw new Error("Not enough stats to display this account.");
          case 405:
          case 402: throw new Error("The stats server is currently unavailable.");
          case 408: throw new Error("The stats data is corrupted.");
          case 508: throw new Error("Server is overloaded. Try again later.");
          case 503: throw new Error("Maintenance in progress. Try again later.");
          default: throw new Error("The stats server could not complete the request.");
        }
      }

      if (!isStatsResponse(json.content)) {
        throw new Error("The stats response has an invalid or incomplete structure.");
      }

      // Keep the Game Content API model intact. No DTO mapping or legacy normalization.
      const responseData = json.content;
      if (requestId !== requestSequence.current) return;

      saveRecentSearch(responseData.player.id);
      saveCachedResponse(normalizedId, responseData, accessScope);
      setData(responseData);
      window.history.replaceState(null, "", `/stats/#${normalizedId}`);
    } catch (caught) {
      if (requestId !== requestSequence.current) return;
      if (caught instanceof TypeError && caught.message.includes("fetch")) {
        setError("Unable to connect to the stats server.");
      } else if (caught instanceof Error && caught.message && !/code\s+\d+|https?:\/\/|An error occurred/i.test(caught.message)) {
        setError(caught.message);
      } else {
        setError("The stats server could not complete the request. Please try again later. Contact support if the issue persists.");
      }
      setData(null);
    } finally {
      if (requestId === requestSequence.current) setLoading(false);
    }
  }, []);

  return { data, loading, error, searchById };
}
