"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { API_URL, apiFetch } from "@/lib/api";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";

type Snapshot = {
  playerId: string;
  playerName: string;
  kills: number;
  deaths: number;
  extractions: number;
  relics: number;
  uniqueRelics: number;
  seasonRelicTotal: number;
};
type OverlaySettings = {
  showKdRate: boolean;
  showExtractionDeathRate: boolean;
  showRelicsExtracted: boolean;
  showRelicCollection: boolean;
  showExtractionsDeaths: boolean;
};
type Payload = {
  session: { id: string; expiresAt: number; baseline: Snapshot };
  snapshot: Snapshot;
  settings: OverlaySettings;
};
type Stored = { sessionId: string; previous: Snapshot; events: string[] };

const SEASON_RELIC_TOTAL = 80;
const DEFAULT_OVERLAY_SETTINGS: OverlaySettings = {
  showKdRate: true,
  showExtractionDeathRate: true,
  showRelicsExtracted: true,
  showRelicCollection: true,
  showExtractionsDeaths: true,
};

function normalizeSnapshot(snapshot: Partial<Snapshot> & { relics?: number }, fallback?: Snapshot): Snapshot {
  return {
    playerId: snapshot.playerId || fallback?.playerId || "",
    playerName: snapshot.playerName || fallback?.playerName || "",
    kills: Number.isFinite(Number(snapshot.kills)) ? Number(snapshot.kills) : fallback?.kills ?? 0,
    deaths: Number.isFinite(Number(snapshot.deaths)) ? Number(snapshot.deaths) : fallback?.deaths ?? 0,
    extractions: Number.isFinite(Number(snapshot.extractions)) ? Number(snapshot.extractions) : fallback?.extractions ?? 0,
    relics: Number.isFinite(Number(snapshot.relics)) ? Number(snapshot.relics) : fallback?.relics ?? 0,
    uniqueRelics: Number.isFinite(Number(snapshot.uniqueRelics)) ? Number(snapshot.uniqueRelics) : fallback?.uniqueRelics ?? 0,
    seasonRelicTotal: Number.isFinite(Number(snapshot.seasonRelicTotal)) && Number(snapshot.seasonRelicTotal) > 0
      ? Number(snapshot.seasonRelicTotal)
      : fallback?.seasonRelicTotal ?? SEASON_RELIC_TOTAL,
  };
}

function formatRate(numerator: number, denominator: number): string {
  if (denominator === 0) return numerator > 0 ? "∞" : "0.00";
  return (numerator / denominator).toFixed(2);
}

function currentSnapshotForExpired(
  baseline: Partial<Snapshot>,
  saved: Stored | null,
  sessionId: string
): Snapshot {
  if (saved?.sessionId === sessionId) return normalizeSnapshot(saved.previous);
  return normalizeSnapshot(baseline);
}

export default function StreamerOverlayPage() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [payload, setPayload] = useState<Payload | null>(null);
  const [stored, setStored] = useState<Stored | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const update = useCallback(async (initial = false) => {
    if (!token) { setError("Overlay token missing."); return; }
    try {
      const response = await apiFetch(`${API_URL}/api/streamer/overlay?token=${encodeURIComponent(token)}`, { cache: "no-store" });
      const result = await readApiResponse<Payload & { session?: Payload["session"] }>(response);
      const data = result.content;
      if (response.status === 409 && result.code === 105 && data?.session) {
        const key = `misfitz-stream-${data.session.id}`;
        let saved: Stored | null = null;
        try { const raw = localStorage.getItem(key); saved = raw ? JSON.parse(raw) as Stored : null; } catch { saved = null; }
        setStored(saved);
        const previousSnapshot = currentSnapshotForExpired(data.session!.baseline, saved, data.session!.id);
        setPayload(current => ({
          session: {
            ...data.session!,
            baseline: normalizeSnapshot(data.session!.baseline, previousSnapshot),
          },
          snapshot: current && current.session.id === data.session!.id
            ? current.snapshot
            : previousSnapshot,
          settings: { ...DEFAULT_OVERLAY_SETTINGS, ...(data.settings || {}) },
        }));
        setError("");
        if (timer.current) clearInterval(timer.current);
        return;
      }
      if (!response.ok || !isApiCode(result, 200) || !data) throw new Error("Overlay is currently unavailable.");
      const rawNext = data as Payload;
      const snapshot = normalizeSnapshot(rawNext.snapshot);
      const rawBaseline = rawNext.session.baseline as Partial<Snapshot>;
      const baseline = normalizeSnapshot({
        ...rawBaseline,
        // Existing sessions created before kills were added have no kills baseline.
        // Treat their current kill count as the starting point to avoid counting old kills.
        kills: rawBaseline.kills ?? snapshot.kills,
      }, snapshot);
      const next: Payload = {
        ...rawNext,
        session: { ...rawNext.session, baseline },
        snapshot,
        settings: { ...DEFAULT_OVERLAY_SETTINGS, ...(rawNext.settings || {}) },
      };
      const key = `misfitz-stream-${next.session.id}`;
      let prior: Stored | null = null;
      try { const raw = localStorage.getItem(key); prior = raw ? JSON.parse(raw) as Stored : null; } catch { prior = null; }
      if (!prior || prior.sessionId !== next.session.id) {
        prior = { sessionId: next.session.id, previous: next.session.baseline, events: [] };
      } else {
        const deaths = Math.max(0, next.snapshot.deaths - prior.previous.deaths);
        const wins = Math.max(0, next.snapshot.extractions - prior.previous.extractions);
        const added = [...Array(Math.min(deaths, 20)).fill("death"), ...Array(Math.min(wins, 20)).fill("win")];
        prior = { sessionId: next.session.id, previous: next.snapshot, events: [...prior.events, ...added].slice(-5) };
      }
      if (initial && prior.previous.playerId !== next.snapshot.playerId) prior = { sessionId: next.session.id, previous: next.session.baseline, events: [] };
      localStorage.setItem(key, JSON.stringify(prior));
      setStored(prior);
      setPayload(next);
      setError("");
    } catch {
      setError("Overlay is currently unavailable. Please try again later.");
    }
  }, [token]);

  useEffect(() => {
    update(true);
    timer.current = setInterval(() => update(false), 5 * 60 * 1000);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [update]);

  const expired = !payload || payload.session.expiresAt <= Date.now();
  const totals = useMemo(() => {
    if (!payload) return { kills: 0, deaths: 0, extractions: 0, relics: 0 };
    const b = payload.session.baseline, s = payload.snapshot;
    return {
      kills: Math.max(0, s.kills - (b.kills ?? s.kills)),
      deaths: Math.max(0, s.deaths - b.deaths),
      extractions: Math.max(0, s.extractions - b.extractions),
      relics: Math.max(0, s.relics - b.relics),
    };
  }, [payload]);

  if (error && !payload) return <main className="min-h-screen bg-transparent p-3 font-sans text-white"><div role="alert" className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-center text-red-300">{error}</div></main>;
  if (!payload) return null;

  const kdRate = formatRate(totals.kills, totals.deaths);
  const extractionDeathRate = formatRate(totals.extractions, totals.deaths);
  const relicTotal = payload.snapshot.seasonRelicTotal || SEASON_RELIC_TOTAL;
  const relicProgress = Math.min(100, Math.max(0, (payload.snapshot.uniqueRelics / relicTotal) * 100));

  async function keepTracking() {
    setBusy(true);
    try {
      const response = await apiFetch(`${API_URL}/api/streamer/overlay/keep-alive`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
      const result = await readApiResponse(response);
      if (!response.ok || !isApiCode(result, 99, 200)) throw new Error("The session could not be extended. Please try again later.");
      await update(true);
    } catch { setError("The session could not be extended. Please try again later."); }
    finally { setBusy(false); }
  }

  const events = stored?.events || [];

  return <main className="min-h-screen bg-transparent p-2 font-sans text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]">
    <div className="inline-flex flex-col gap-1 rounded-md bg-black/25 px-3 py-2">
      <div className="text-lg font-extrabold leading-tight">{payload.snapshot.playerName} <span className="text-sm font-medium opacity-80">({payload.snapshot.playerId})</span></div>
      <div className="flex items-center gap-2" aria-label="Recent matches">{events.map((event, index) => <span key={`${event}-${index}`} className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-black ${event === "death" ? "bg-red-600 text-white" : "bg-emerald-500 text-white"}`}>{event === "death" ? "X" : "O"}</span>)}</div>
      {payload.settings.showExtractionsDeaths && (
        <div className="flex flex-nowrap gap-4 whitespace-nowrap text-sm font-semibold">
          <span>Extractions: {totals.extractions}</span>
          <span>Deaths: {totals.deaths}</span>
        </div>
      )}
      {(payload.settings.showKdRate || payload.settings.showExtractionDeathRate || payload.settings.showRelicsExtracted) && (
        <div className="flex flex-nowrap gap-4 whitespace-nowrap text-sm font-semibold">
          {payload.settings.showKdRate && <span>K/D: {kdRate}</span>}
          {payload.settings.showExtractionDeathRate && <span>Extraction/Death: {extractionDeathRate}</span>}
          {payload.settings.showRelicsExtracted && <span>Relics Extracted: {totals.relics}</span>}
        </div>
      )}
      {payload.settings.showRelicCollection && (
        <div className="mt-1 min-w-52">
          <div className="mb-1 flex justify-between text-xs font-semibold">
            <span>Season Collection</span>
            <span>{payload.snapshot.uniqueRelics}/{relicTotal}</span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-white/20"
            role="progressbar"
            aria-label="Season relic collection"
            aria-valuemin={0}
            aria-valuemax={relicTotal}
            aria-valuenow={Math.min(relicTotal, payload.snapshot.uniqueRelics)}
          >
            <div className="h-full rounded-full bg-[#7CFF00] transition-[width]" style={{ width: `${relicProgress}%` }} />
          </div>
        </div>
      )}
      {expired && <button onClick={keepTracking} disabled={busy} className="mt-1 w-fit rounded bg-white px-2 py-1 text-xs font-bold text-black disabled:opacity-50">I'M LIVE / KEEP TRACKING</button>}
      {error && <div role="alert" className="mt-3 rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-center text-xs text-red-300">{error}</div>}
    </div>
  </main>;
}
