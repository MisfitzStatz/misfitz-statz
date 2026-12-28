/**
 * Frontend-only season display labels.
 * Season IDs remain unchanged for API requests and data lookups.
 */
const SEASON_DISPLAY_NAMES: Record<string, string> = {
  genesis: "Genesis",
  arrivial: "Arrival",
};

export function getSeasonDisplayName(seasonId: string | null | undefined): string {
  if (!seasonId) return "Season data unavailable";
  if (seasonId === "total") return "Total";

  return SEASON_DISPLAY_NAMES[seasonId]
    ?? seasonId.replace(/^Season_/, "").replace(/_/g, " ");
}
