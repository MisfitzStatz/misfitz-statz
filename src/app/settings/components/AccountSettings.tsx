"use client";

import { useEffect, useState } from "react";
import { API_URL, apiFetch } from "@/lib/api";

type FlagEntry = { flag: string };
type PlayerFlagEntry = { playerId: string | null; flags: string[] };
type Standing = { suspended?: boolean; flags?: FlagEntry[]; playerFlags?: PlayerFlagEntry[] };

const FLAG_LABELS: Record<string, string> = {
  discord_suspended: "Account suspension",
  suspended: "Account suspension",
  automatic_verify_flag: "Automatic verification restriction",
  verify_flag: "Verification restriction",
  flag_report: "Report restriction",
  flag_cheating: "Gameplay restriction",
  playerID_suspended: "Player account suspension",
  flag_name: "Player name restriction",
  flag_privacy: "Privacy restriction",
};

const FLAG_MESSAGES: Record<string, string> = {
  discord_suspended: "Your Discord-linked account has been suspended. Access is restricted.",
  suspended: "Your account has been suspended. Access is restricted.",
  automatic_verify_flag: "Verification was automatically restricted after repeated verification failures.",
  verify_flag: "Your account is currently not allowed to complete verification.",
  flag_report: "Your account is restricted from submitting reports.",
  flag_cheating: "We suspect that cheating occurred on this PlayerID. Access to some features has been restricted.",
  playerID_suspended: "This PlayerID has been suspended and access to related features is restricted.",
  flag_name: "This PlayerID has been restricted because of its player name.",
  flag_privacy: "This PlayerID has been restricted because of a privacy-related issue.",
};

function FlagList({ flags, prefix }: { flags: string[]; prefix?: string }) {
  return (
    <ul className="mt-3 space-y-3">
      {flags.map((flag, index) => (
        <li
          key={`${prefix ?? "account"}-${flag}-${index}`}
          style={{
            border: "1px solid #e7151596",
            backgroundColor: "#97121227",
            borderRadius: "12px",
            padding: "16px",
          }}
        >
          <p className="text-sm font-bold text-white">
            {FLAG_LABELS[flag] ?? "Account restriction"}
          </p>
          <p className="mt-1 text-sm leading-6 text-white/70">
            {FLAG_MESSAGES[flag] ?? "Some account features are restricted because of this issue."}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function AccountSettings({ loggedIn }: { loggedIn: boolean }) {
  const [standing, setStanding] = useState<Standing | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!loggedIn) return;

    let cancelled = false;
    async function load() {
      try {
        const response = await apiFetch(`${API_URL}/auth/settings`, {
          credentials: "include",
          cache: "no-store",
        });
        const data = await response.json();
        if (!response.ok || data?.code !== 310) {
          throw new Error(`Settings request failed (${data?.code ?? response.status})`);
        }
        if (!cancelled) {
          setStanding(data.content?.settings?.accountStanding ?? { flags: [], playerFlags: [] });
        }
      } catch (error) {
        console.error("Could not load account standing:", error);
        if (!cancelled) setLoadError(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [loggedIn]);

  if (!loggedIn) {
    return (
      <section
        className="rounded-3xl border p-6 backdrop-blur-xl"
        style={{
          borderColor: "rgba(251, 191, 36, 0.65)",
          borderWidth: "1px",
          backgroundColor: "rgba(251, 191, 36, 0.14)",
        }}
      >
        <h2 className="mt-2 text-2xl font-bold text-white">Not logged in</h2>
        <p className="mt-3 text-white/60">You are currently not logged in, some features may be unavailable.</p>
      </section>
    );
  }

  if (loadError) {
    return (
      <section
        className="rounded-3xl border p-6 backdrop-blur-xl"
        style={{
          borderColor: "rgba(248, 113, 113, 0.7)",
          borderWidth: "1px",
          backgroundColor: "rgba(248, 113, 113, 0.14)",
        }}
      >
        <p className="text-sm font-semibold uppercase tracking-wider text-white/40">Account</p>
        <h2 className="mt-2 text-2xl font-bold text-white">Account Settings</h2>
        <div role="alert" className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-center text-sm text-red-300">
          Account standing could not be loaded. Please refresh the page or sign in again.
        </div>
      </section>
    );
  }

  if (!standing) {
    return (
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <p className="mt-4 text-sm text-white/50">Loading account standing...</p>
      </section>
    );
  }

  const accountFlags = (standing.flags ?? []).map((entry) => entry.flag).filter(Boolean);
  const playerFlags = standing.playerFlags ?? [];
  const hasFlags = Boolean(standing.suspended) || accountFlags.length > 0 || playerFlags.some((entry) => entry.flags?.length);

  return (
    <section
      className="rounded-3xl border p-6 backdrop-blur-xl"
      style={{
        borderWidth: "1px",
        borderColor: hasFlags ? "rgba(248, 113, 113, 0.7)" : "rgba(124, 255, 0, 0.7)",
        backgroundColor: hasFlags ? "rgba(248, 113, 113, 0.14)" : "rgba(124, 255, 0, 0.10)",
      }}
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-white/40">Account Standing</p>
        <h3 className="mt-2 text-xl font-bold">
          {hasFlags ? "Your MisfitzStatz Account is restricted" : "Your MisfitzStatz account has a good standing"}
        </h3>

        {accountFlags.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">Account flags</p>
            <FlagList flags={accountFlags} />
          </div>
        )}

        {playerFlags.filter((entry) => entry.flags?.length).map((entry, index) => (
          <div className="mt-5" key={`${entry.playerId ?? "restricted-player"}-${index}`}>
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">
              {entry.playerId ? `PlayerID: ${entry.playerId}` : "Restricted PlayerID flags"}
            </p>
            <FlagList flags={entry.flags} prefix={entry.playerId ?? "hidden-player"} />
          </div>
        ))}
      </div>
    </section>
  );
}
