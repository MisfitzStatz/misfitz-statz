"use client";

import { useCallback, useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import { authFetch, isDevAccount } from "@/lib/auth";
import { useAuth } from "@/lib/AuthContext";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";

type OverlaySettings = {
  showKdRate: boolean;
  showExtractionDeathRate: boolean;
  showRelicsExtracted: boolean;
  showRelicCollection: boolean;
  showExtractionsDeaths: boolean;
};

const DEFAULT_OVERLAY_SETTINGS: OverlaySettings = {
  showKdRate: true,
  showExtractionDeathRate: true,
  showRelicsExtracted: true,
  showRelicCollection: true,
  showExtractionsDeaths: true,
};

type Status = {
  eligible: boolean;
  reason: string | null;
  playerId: string | null;
  tokenExists: boolean;
  session: { id: string; startedAt: number; expiresAt: number; expired?: boolean } | null;
};

const reasonText: Record<string, string> = {
  CREATOR_BADGE_REQUIRED: "Not eligible. You must have the Misfitz Creator Badge to use the Streamer Tool.",
  DEFAULT_STATS_ACCOUNT_REQUIRED: "Please set up a verified, public Default Stats account under Settings first.",
  PLAYER_UNAVAILABLE: "Your selected player account is currently unavailable.",
};

export default function StreamerPage() {
  const { loggedIn, account, loading } = useAuth();
  const [status, setStatus] = useState<Status | null>(null);
  const [overlayUrl, setOverlayUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [overlaySettings, setOverlaySettings] = useState<OverlaySettings>(DEFAULT_OVERLAY_SETTINGS);
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState("");
  const [settingsError, setSettingsError] = useState("");

  const refresh = useCallback(async () => {
    const response = await authFetch(`${API_URL}/api/streamer/status`);
    if (!response.ok) throw new Error("Streamer-Status could not be loaded.");
    const result = await readApiResponse<Status>(response);
    if (!response.ok || !isApiCode(result, 200) || !result.content) {
      throw new Error("Streamer-Status could not be loaded.");
    }
    setStatus(result.content);
  }, []);

  useEffect(() => {
    if (!loading && loggedIn) {
      refresh().catch(() => {
        setMessageType("error");
        setMessage("Streamer status could not be loaded. Please try again later.");
      });
    }
  }, [loading, loggedIn, refresh]);

  useEffect(() => {
    if (loading || !loggedIn) return;

    let cancelled = false;
    async function loadOverlaySettings() {
      setSettingsLoading(true);
      setSettingsError("");
      try {
        const response = await authFetch(`${API_URL}/api/streamer/settings`);
        const result = await readApiResponse<{ settings: Partial<OverlaySettings> }>(response);
        if (!response.ok || !isApiCode(result, 200) || !result.content?.settings) {
          throw new Error("Overlay settings could not be loaded.");
        }
        if (!cancelled) {
          const saved = result.content.settings;
          setOverlaySettings({
            showKdRate: typeof saved.showKdRate === "boolean" ? saved.showKdRate : true,
            showExtractionDeathRate: typeof saved.showExtractionDeathRate === "boolean" ? saved.showExtractionDeathRate : true,
            showRelicsExtracted: typeof saved.showRelicsExtracted === "boolean" ? saved.showRelicsExtracted : true,
            showRelicCollection: typeof saved.showRelicCollection === "boolean" ? saved.showRelicCollection : true,
            showExtractionsDeaths: typeof saved.showExtractionsDeaths === "boolean" ? saved.showExtractionsDeaths : true,
          });
        }
      } catch {
        if (!cancelled) setSettingsError("Overlay settings could not be loaded. Please refresh the page.");
      } finally {
        if (!cancelled) setSettingsLoading(false);
      }
    }

    loadOverlaySettings();
    return () => { cancelled = true; };
  }, [loading, loggedIn]);

  async function saveOverlaySettings() {
    setSettingsSaving(true);
    setSettingsMessage("");
    setSettingsError("");
    try {
      const response = await authFetch(`${API_URL}/api/streamer/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: overlaySettings }),
      });
      const result = await readApiResponse<{ settings: OverlaySettings }>(response);
      if (!response.ok || !isApiCode(result, 200) || !result.content?.settings) {
        throw new Error("Overlay settings could not be saved.");
      }
      setOverlaySettings(result.content.settings);
      setSettingsMessage("Overlay display settings saved.");
    } catch {
      setSettingsError("Overlay display settings could not be saved. Please try again.");
    } finally {
      setSettingsSaving(false);
    }
  }

  function updateOverlaySetting(key: keyof OverlaySettings, checked: boolean) {
    setOverlaySettings(current => ({ ...current, [key]: checked }));
    setSettingsMessage("");
    setSettingsError("");
  }

  async function action(path: string, body?: unknown) {
    setBusy(true);
    setMessage("");
    setMessageType("success");
    try {
      const response = await authFetch(`${API_URL}/api/streamer/${path}`, {
        method: "POST",
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      const result = await readApiResponse<{ url?: string }>(response);
      if (!response.ok || !isApiCode(result, 200, 99)) throw new Error("The requested action could not be completed. Please try again later.");
      if (result.content?.url) setOverlayUrl(result.content.url);
      if (path === "token") setMessage("Copy Overlay-URL. A new URL will invalidate the previous one.");
      else if (path === "start") setMessage("Tracking started. All stream counters will reset to 0.");
      else if (path === "stop") setMessage("Tracking stopped. The session has been deleted.");
      else setMessage("Session extended by two hours.");
      await refresh();
    } catch {
      setMessageType("error");
      setMessage("The requested action could not be completed. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <main className="mx-auto w-full max-w-7xl px-5 pb-20 pt-10 text-white sm:px-8 sm:pt-14 lg:px-12">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <p className="text-sm text-white/50">Loading...</p>
        </section>
      </main>
    );
  }

  if (!loggedIn) {
    return (
      <main className="mx-auto w-full max-w-7xl px-5 pb-20 pt-10 text-white sm:px-8 sm:pt-14 lg:px-12">
        <header className="max-w-3xl">
          <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Streamer <span className="bg-gradient-to-r from-[#7CFF00] to-[#00D9FF] bg-clip-text text-transparent">Tool</span>
          </h1>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Manage your Misfitz stream overlay and tracking session for OBS.
          </p>
        </header>
        <section className="mt-8 rounded-3xl border border-amber-400/40 bg-amber-400/10 p-6 backdrop-blur-xl">
          <h2 className="text-xl font-bold text-white">Not logged in</h2>
          <p className="mt-3 leading-7 text-white/70">Log in with Discord to manage the Streamer Tool.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-20 pt-10 text-white sm:px-8 sm:pt-14 lg:px-12">
      <header className="max-w-3xl">
        <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Streamer <span className="bg-gradient-to-r from-[#7CFF00] to-[#00D9FF] bg-clip-text text-transparent">Tool</span>
        </h1>
        <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
          OBS overlay for your current Misfitz session. The tool uses your Default Stats account.
        </p>
      </header>

      {isDevAccount(account) ? (
        <section className="mt-8 rounded-3xl border border-red-400/50 bg-red-500/10 p-6 text-red-200 backdrop-blur-xl">
          <h2 className="text-lg font-bold text-white">Streamer Tool unavailable</h2>
          <p className="mt-2 text-sm leading-6 text-white/70">Streamer Tool is currently unavailable.</p>
        </section>
      ) : null}

      {!isDevAccount(account) && status && !status.eligible ? (
        <section className="mt-8 rounded-3xl border border-red-400/50 bg-red-500/10 p-6 backdrop-blur-xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-red-200/70">Access restricted</p>
          <h2 className="mt-2 text-xl font-bold text-white">Streamer Tool unavailable</h2>
          <p className="mt-3 leading-7 text-white/75">
            {reasonText[status.reason || ""] || "Streamer Tool not available."}
          </p>
        </section>
      ) : null}

      {status?.eligible && (
        <section className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/40">Connected Account</p>
              <p className="mt-2 text-xl font-bold text-white sm:text-2xl">{status.playerId}</p>
            </div>
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-bold tracking-wide ${
                status.session
                  ? status.session.expired
                    ? "border-amber-300/30 bg-amber-300/10 text-amber-200"
                    : "border-[#7CFF00]/30 bg-[#7CFF00]/10 text-[#7CFF00]"
                  : "border-white/10 bg-white/5 text-white/50"
              }`}
            >
              {status.session ? (status.session.expired ? "CONFIRMATION REQUIRED" : "TRACKING ACTIVE") : "NOT ACTIVE"}
            </span>
          </div>

          <div className="h-px bg-white/10" />

          <div className="flex flex-wrap gap-3">
            {!status.tokenExists ? (
              <button
                disabled={busy}
                onClick={() => action("token")}
                className="rounded-xl bg-[#7CFF00] px-5 py-3 font-bold text-[#0b1220] transition-colors hover:bg-[#91ff2b] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Create Overlay URL
              </button>
            ) : (
              <button
                disabled={busy}
                onClick={() => action("token")}
                className="rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-5 py-3 font-bold text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/15 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Regenerate URL
              </button>
            )}
            <button
              disabled={busy || !status.tokenExists || !!status.session}
              onClick={() => action("start")}
              className="rounded-xl border border-[#7CFF00]/30 bg-[#7CFF00]/10 px-5 py-3 font-bold text-[#7CFF00] transition-colors hover:bg-[#7CFF00]/15 disabled:cursor-not-allowed disabled:opacity-30"
            >
              START
            </button>
            <button
              disabled={busy || !status.session}
              onClick={() => { if (window.confirm("Really end and delete the current session?")) action("stop"); }}
              className="rounded-xl border border-red-400/40 bg-red-400/5 px-5 py-3 font-bold text-red-300 transition-colors hover:bg-red-400/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              STOP
            </button>
            <button
              disabled={busy || !status.session}
              onClick={() => { if (window.confirm("Start new session? The current stream counters will be reset.")) action("start"); }}
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-bold text-white/80 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              RESTART
            </button>
            <button
              disabled={busy || !status.session}
              onClick={() => action("keep-alive")}
              className="rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/5 px-5 py-3 font-bold text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              I'M LIVE / KEEP TRACKING
            </button>
          </div>

          {status.session && (
            <p className="text-sm leading-6 text-white/50">
              {status.session.expired
                ? "Session is expired. Confirm if you want to continue streaming."
                : `Session is active until ${new Date(status.session.expiresAt).toLocaleString()}.`}
            </p>
          )}

          {overlayUrl && (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-white/40">OBS Browser Source URL</p>
              <code className="mt-3 block break-all rounded-xl bg-black/30 p-4 text-sm leading-6 text-[#00D9FF]">
                {overlayUrl}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(overlayUrl)}
                className="mt-4 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10"
              >
                Copy URL
              </button>
            </div>
          )}
        </section>
      )}

      {message && (
        <div
          role={messageType === "error" ? "alert" : "status"}
          className={`mt-5 rounded-2xl border p-4 text-sm leading-6 backdrop-blur-xl ${
            messageType === "error"
              ? "border-red-400/40 bg-red-500/10 text-red-200"
              : "border-[#7CFF00]/30 bg-[#7CFF00]/10 text-[#c5ff8a]"
          }`}
        >
          {message}
        </div>
      )}

      <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8">
        <h2 className="mt-2 text-2xl font-bold leading-tight text-[#7CFF00]">OBS Setup</h2>
        <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-7 text-white/70 marker:font-semibold marker:text-[#7CFF00]">
          <li>Create the Overlay URL.</li>
          <li>Add a Browser Source in OBS.</li>
          <li>Insert the URL and do not enable "Shutdown source when not visible" if you want the overlay to continue running during scene changes.</li>
          <li>Adjust the size and position directly in OBS.</li>
        </ol>
      </section>

      <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8">
        <h2 className="mt-2 text-2xl font-bold leading-tight text-[#7CFF00]">Overlay Display Settings</h2>
        <p className="mt-3 text-sm leading-6 text-white/60">
          Choose which session statistics and season progress appear in your OBS overlay.
        </p>

        {settingsLoading ? (
          <p className="mt-5 text-sm text-white/50">Loading display settings...</p>
        ) : (
          <div className="mt-5 space-y-4">
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              <span className="text-sm font-semibold text-white/85">Show K/D Rate</span>
              <input type="checkbox" checked={overlaySettings.showKdRate} onChange={event => updateOverlaySetting("showKdRate", event.target.checked)} className="h-5 w-5 accent-[#7CFF00]" />
            </label>
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              <span className="text-sm font-semibold text-white/85">Show Extraction/Death Rate</span>
              <input type="checkbox" checked={overlaySettings.showExtractionDeathRate} onChange={event => updateOverlaySetting("showExtractionDeathRate", event.target.checked)} className="h-5 w-5 accent-[#7CFF00]" />
            </label>
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              <span className="text-sm font-semibold text-white/85">Relics Extracted</span>
              <input type="checkbox" checked={overlaySettings.showRelicsExtracted} onChange={event => updateOverlaySetting("showRelicsExtracted", event.target.checked)} className="h-5 w-5 accent-[#7CFF00]" />
            </label>
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              <span className="text-sm font-semibold text-white/85">Show Relic Collection (X/80)</span>
              <input type="checkbox" checked={overlaySettings.showRelicCollection} onChange={event => updateOverlaySetting("showRelicCollection", event.target.checked)} className="h-5 w-5 accent-[#7CFF00]" />
            </label>
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              <span className="text-sm font-semibold text-white/85">Show Extractions and Deaths</span>
              <input type="checkbox" checked={overlaySettings.showExtractionsDeaths} onChange={event => updateOverlaySetting("showExtractionsDeaths", event.target.checked)} className="h-5 w-5 accent-[#7CFF00]" />
            </label>
          </div>
        )}

        {settingsError && <p role="alert" className="mt-4 text-sm text-red-300">{settingsError}</p>}
        {settingsMessage && <p role="status" className="mt-4 text-sm text-[#c5ff8a]">{settingsMessage}</p>}
        <button
          type="button"
          disabled={settingsLoading || settingsSaving}
          onClick={saveOverlaySettings}
          className="mt-5 rounded-xl bg-[#7CFF00] px-5 py-3 font-bold text-[#0b1220] transition-colors hover:bg-[#91ff2b] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {settingsSaving ? "Saving..." : "Save Display Settings"}
        </button>
      </section>
    </main>
  );
}
