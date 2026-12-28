import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/legal/",
        "/about/",
        "/antiherohelper/",
        "/version/website/",
        "/terms/",
        "/privacy/",
        "/stats/",
        "/leaderboards/",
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
