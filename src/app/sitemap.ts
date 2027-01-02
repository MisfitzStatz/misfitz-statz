import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://misfitzstatz.com";

const staticPaths = [
  "/",
  "/about/",
  "/antiherohelper/",
  "/app/",
  "/compare/",
  "/creators/",
  "/discord/",
  "/discord/choose/",
  "/discord/commands/",
  "/discord/communityBot/",
  "/discord/communityBotPlus/",
  "/discord/communityBotPlus/instructions/",
  "/discord/communityBotPlus/upgrade/",
  "/discord/userBot/",
  "/errorcodes/",
  "/game/history/",
  "/game/misfits/",
  "/game/sneak-peeks/",
  "/game/sneak-peeks/3rd-abilities/",
  "/game/sneak-peeks/animations/",
  "/game/sneak-peeks/consumables/",
  "/game/sneak-peeks/maps/",
  "/game/sneak-peeks/new-misfit/",
  "/game/sneak-peeks/relic-road/",
  "/game/sneak-peeks/skill-tree/",
  "/game/sneak-peeks/skins/",
  "/game/sneak-peeks/tricks/",
  "/leaderboards/",
  "/leaderboards/hero/",
  "/legal/",
  "/privacy/",
  "/stats/",
  "/stats/M3o3LLuHqH/",
  "/status/",
  "/terms/",
  "/version/antiherostudios/",
  "/version/game/",
  "/version/website/",
] as const;

const leaderboardCategories = [
  "relics_extracted",
  "playtime",
  "deaths",
  "worldbosses",
  "biggest_extraction",
  "kills",
  "bounty",
] as const;

const leaderboardSeasons = ["all-time", "genesis", "arrival"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${BASE_URL}${path}`,
  }));

  const leaderboardPages: MetadataRoute.Sitemap = leaderboardCategories.flatMap(
    (category) => {
      const categoryUrl = `${BASE_URL}/leaderboards/${category}/`;
      const seasons = category === "biggest_extraction" ? ["all-time"] : leaderboardSeasons;
      return [
        { url: categoryUrl },
        ...seasons.map((season) => ({
          url: `${BASE_URL}/leaderboards/${category}/${season}/`,
        })),
      ];
    },
  );

  return [...staticPages, ...leaderboardPages];
}
