import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/about/",
        "/antiherohelper/",
        "/app/",
        "/compare/",
        "/creators/",
        "/discord/",
        "/errorcodes/",
        "/game/",
        "/leaderboards/",
        "/legal/",
        "/privacy/",
        "/stats/",
        "/status/",
        "/terms/",
        "/version/",
      ],
      disallow: [
        "/hidden/",
        "/dev/",
        "/meta/",
        "/overlay/",
        "/settings/",
        "/streamer/",
        "/verification/",
        "/unsupported-device/",
      ],
    },
    sitemap: "https://misfitzstatz.com/sitemap.xml",
  };
}
