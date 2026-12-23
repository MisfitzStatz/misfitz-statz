
"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import { authFetch, type Account } from "@/lib/auth";

interface EarlyAccessProps {
  loggedIn: boolean;
  account: Account | null;
}

const BADGE_ID = "25App1";
const HERO_COOKIE = "hero_leaderboards";

function hasBadge(achievements?: unknown[]) {
  return achievements?.some((item) => {
    if (typeof item === "string") return item === BADGE_ID;
    if (!item || typeof item !== "object") return false;

    const achievement = item as Record<string, unknown>;
    return (
      achievement.id === BADGE_ID ||
      achievement.achievementId === BADGE_ID ||
      achievement.achievement_id === BADGE_ID
    );
  }) ?? false;
}

function hasHeroCookie() {
  return document.cookie.split(";").some(
    (item) => item.trim() === `${HERO_COOKIE}=true`
  );
}

export default function EarlyAccess({
  loggedIn,
  account,
}: EarlyAccessProps) {
  const [loadingBadge, setLoadingBadge] = useState(false);
  const [badgeEnabled, setBadgeEnabled] = useState(false);
  const [badgeMessage, setBadgeMessage] = useState("");
  const [heroEnabled, setHeroEnabled] = useState(false);

  const isDevMode = account?.isDevAccount === true;
  const allowed = loggedIn && !!account && !isDevMode;
  const alreadyHasBadge = hasBadge(account?.achievements);

  useEffect(() => {
    setHeroEnabled(hasHeroCookie());
  }, []);

  async function enableAppVersion() {
    if (
      !allowed ||
      !account?.discordId ||
      loadingBadge ||
      alreadyHasBadge ||
      badgeEnabled
    ) return;

    setLoadingBadge(true);
    setBadgeMessage("");

    try {
      const response = await authFetch(
        `${API_URL}/auth/verify/badge`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userID: account.discordId,
          }),
        }
      );

      const result = await response.json().catch(() => null) as {
        code?: number;
        content?: string;
      } | null;

      if (result?.code === 320) {
        setBadgeEnabled(true);
        setBadgeMessage("Early access has been activated");
        return;
      }

      if (result?.code === 321) {
        setBadgeMessage("Couldn't activate early access");
        return;
      }

      // Unexpected HTTP responses or malformed API responses are treated as failures.
      setBadgeMessage("Couldn't activate early access");
    } catch (error) {
      console.error(error);
      setBadgeMessage("The server could not enable access.");
    } finally {
      setLoadingBadge(false);
    }
  }

  function enableHeroLeaderboard() {
    if (!allowed || heroEnabled) return;

    const secure =
      window.location.protocol === "https:" ? "; Secure" : "";

    document.cookie =
      `${HERO_COOKIE}=true; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;

    setHeroEnabled(true);
  }

  if (!allowed) {
    return (
    <section
    className="rounded-3xl border p-6 backdrop-blur-xl"
    style={{
        borderColor: "rgba(251, 191, 36, 0.65)",
        borderWidth: "1px",
        backgroundColor: "rgba(251, 191, 36, 0.14)",
    }}
    >
        <p className="text-sm font-semibold uppercase tracking-wider text-lime-300/70">
          Early Access
        </p>

        <p className="mt-4 max-w-2xl text-white/70">
          Early Access to new features are available with MisfitzStatz account
        </p>
      </section>
    );
  }

  return (
    <section
    className="rounded-3xl border p-6 backdrop-blur-xl"
    style={{
        borderColor: "rgba(124, 255, 0, 0.7)",
        borderWidth: "1px",
        backgroundColor: "rgba(124, 255, 0, 0.10)",
    }}
    >
      <p className="text-sm font-semibold uppercase tracking-wider text-lime-300/70">
        Early Access
      </p>

      <h2 className="mt-2 text-2xl font-bold text-white">
        Try new MisfitzStatz features
      </h2>

      <p className="mt-2 text-sm text-white/55">
        Enable experimental features individually and help us test them.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">

        {/* APP VERSION */}
        <article className="rounded-2xl border border-white/10 bg-[#0b1220] p-5">
          <h3 className="text-lg font-bold text-white">
            App-Version
          </h3>

          <p className="mt-2 text-sm text-white/55">
            Get early access to the MisfitzStatz web app and receive
            the App-Version Discord badge.
          </p>

          <button
            type="button"
            onClick={enableAppVersion}
            disabled={
              loadingBadge ||
              alreadyHasBadge ||
              badgeEnabled
            }
            className="mt-5 rounded-xl bg-lime-400/15 px-5 py-3 text-sm font-semibold text-lime-300 transition hover:bg-lime-400/25 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loadingBadge
              ? "Enabling Access..."
              : alreadyHasBadge || badgeEnabled
                ? "Access Enabled"
                : "Get Access"}
          </button>

          {badgeMessage && (
            <p role="status" className="mt-3 text-sm text-white/65">
              {badgeMessage}
            </p>
          )}
        </article>

        {/* HERO LEADERBOARD */}
        <article className="rounded-2xl border border-white/10 bg-[#0b1220] p-5">
          <h3 className="text-lg font-bold text-white">
            Hero Leaderboard
          </h3>

          <p className="mt-2 text-sm text-white/55">
            Unlock the Hero Leaderboard directly in your browser.
          </p>

          <button
            type="button"
            onClick={enableHeroLeaderboard}
            disabled={heroEnabled}
            className="mt-5 rounded-xl bg-lime-400/15 px-5 py-3 text-sm font-semibold text-lime-300 transition hover:bg-lime-400/25 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {heroEnabled ? "Access Enabled" : "Get Access"}
          </button>
        </article>

      </div>
    </section>
  );
}
