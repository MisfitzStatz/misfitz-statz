/**
 * Returns true only when a season contains at least one non-zero statistic.
 * Empty objects and objects containing only zero/null values are excluded.
 */
export function hasSeasonStats(value: unknown): boolean {
  if (typeof value === "number") return Number.isFinite(value) && value !== 0;
  if (Array.isArray(value)) return value.some(hasSeasonStats);
  if (value && typeof value === "object") {
    return Object.values(value as Record<string, unknown>).some(hasSeasonStats);
  }
  return false;
}

export function getAvailableSeasons(
  seasons: Record<string, unknown> | null | undefined,
): string[] {
  if (!seasons || typeof seasons !== "object" || Array.isArray(seasons)) return [];

  return Object.entries(seasons)
    .filter(([, stats]) => hasSeasonStats(stats))
    .map(([seasonId]) => seasonId);
}
