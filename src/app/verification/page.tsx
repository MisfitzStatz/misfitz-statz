"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getCurrentAccount,
  startVerification,
  checkVerification,
  cancelVerification,
  removePlayer,
  type Account,
  type VerificationData,
} from "@/lib/auth";
import { API_URL, apiFetch } from "@/lib/api";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";

type VerificationPayload = VerificationData & {
  instruction?: string;
  durationMs?: number;
  misfit?: string;
  retryLeft?: number;
};

type StoredVerification = {
  playerId: string;
  payload: VerificationPayload;
  startedAt: number;
  expiresAt: number;
};

const VERIFICATION_STORAGE_KEY = "verification";
const VERIFICATION_STORAGE_TTL = 15 * 60 * 1000;

function readStoredVerification(): StoredVerification | null {
  try {
    const raw = localStorage.getItem(VERIFICATION_STORAGE_KEY);
    if (!raw) return null;

    const stored = JSON.parse(raw) as StoredVerification;
    if (
      !stored ||
      typeof stored.playerId !== "string" ||
      typeof stored.startedAt !== "number" ||
      typeof stored.expiresAt !== "number" ||
      !stored.payload ||
      Date.now() >= stored.expiresAt ||
      Date.now() - stored.startedAt > VERIFICATION_STORAGE_TTL
    ) {
      clearStoredVerification();
      return null;
    }

    return stored;
  } catch {
    clearStoredVerification();
    return null;
  }
}

function clearStoredVerification() {
  try {
    localStorage.removeItem(VERIFICATION_STORAGE_KEY);
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
}

function displayPlayerId(playerId: string) {
  return playerId.replace(/^Player:/i, "").trim();
}

function isValidPlayerId(playerId: string) {
  return /^[A-Za-z0-9]{10}$/.test(playerId);
}

function sanitizePlayerId(value: string) {
  return value
    .trim()
    .replace(/^Player:/i, "")
    .replace(/[^A-Za-z0-9]/g, "")
    .slice(0, 10);
}

function safeVerificationError(error: unknown, fallback: string): string {
  if (error instanceof TypeError) return "The verification service could not be reached. Please try again later.";
  if (error instanceof Error && error.message && !/code\s+\d+|https?:\/\//i.test(error.message)) return error.message;
  return fallback;
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, "0")}`;
}

function verificationErrorMessage(code: string) {
  switch (Number(code)) {
    case 306: return "A verification is already running.";
    case 204: return "Player not found.";
    case 203: return "You are not allowed to verify this player account.";
    case 206: return "This account is restricted and cannot be verified.";
    case 303: return "This player account is already verified.";
    case 304: return "There is no active verification.";
    case 305: return "Verification failed or expired. Start a new verification to try again.";
    case 307: return "The verification server could not be reached.";
    case 400: return "Invalid Player ID.";
    case 407: return "Not enough stats to verify this player.";
    case 505: return "Verification is not available for this account.";
    case 302: return "Verification cancelled.";
    case 105:
    case 104: return "You must be logged in.";
    case 500: return "The server encountered an internal error. Please try again later.";
    default: return "An unexpected error occurred.";
  }
}

export default function VerificationPage() {
  const [loading, setLoading] = useState(true);
  const [account, setAccount] = useState<Account | null>(null);
  const [playerId, setPlayerId] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [verificationActive, setVerificationActive] = useState(false);
  const [verificationPlayer, setVerificationPlayer] = useState<VerificationPayload | null>(null);
  const [verificationInstruction, setVerificationInstruction] = useState("");
  const [verificationMessage, setVerificationMessage] = useState("");
  const [verificationError, setVerificationError] = useState("");
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function initialize() {
      try {
        const stored = readStoredVerification();
        if (stored && !cancelled) {
          const durationSeconds = Math.max(
            1,
            Math.ceil((stored.payload.durationMs ?? 10 * 60 * 1000) / 1000)
          );
          const elapsedSeconds = Math.floor((Date.now() - stored.startedAt) / 1000);
          const remainingSeconds = Math.max(0, durationSeconds - elapsedSeconds);

          if (remainingSeconds > 0) {
            setPlayerId(displayPlayerId(stored.playerId));
            setVerificationActive(true);
            setVerificationPlayer(stored.payload);
            setVerificationInstruction(
              stored.payload.instruction ||
                "Follow the verification task shown here, then return and check your verification."
            );
            setTimeLeft(remainingSeconds);
            setVerificationMessage(
              "Verification restored. Complete the task before the timer expires."
            );
          } else {
            clearStoredVerification();
          }
        }

        const currentAccount = await getCurrentAccount();
        if (!cancelled) setAccount(currentAccount);
      } catch (error) {
        console.error("AUTH INITIALIZATION ERROR:", error);
        if (!cancelled) setAccount(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    initialize();
    return () => { cancelled = true; };
  }, []);

  async function searchPlayer() {
    if (!isValidPlayerId(playerId) || searchLoading || verificationActive) {
      setSearchError("Player ID must be exactly 10 characters. Only A–Z, a–z and 0–9 are allowed.");
      return;
    }
    const cleanedId = `Player:${playerId}`;
    setSearchLoading(true);
    setSearchError("");
    setSearchResult(null);
    setVerificationError("");
    try {
      const response = await apiFetch(`${API_URL}/api/player/${cleanedId}`);
      const result = await readApiResponse(response);
      if (!response.ok || !isApiCode(result, 401)) {
        throw new Error(result.code === 404 ? "Player not found." : result.code === 403 ? "Player ID is private or blacklisted." : "PlayerID not found.");
      }
      const content = result.content as { player?: { name?: string; id?: string } } | undefined;
      setSearchResult(content?.player ?? null);
    } catch (error) {
      setSearchError(safeVerificationError(error, "Could not search for this player. Please try again later."));
    } finally {
      setSearchLoading(false);
    }
  }

  async function handleStartVerification() {
    if (!isValidPlayerId(playerId) || verificationLoading) {
      setVerificationError("Player ID must be exactly 10 characters. Only A–Z, a–z and 0–9 are allowed.");
      return;
    }
    const cleanedId = `Player:${playerId}`;
    setVerificationLoading(true);
    setVerificationError("");
    setVerificationMessage("");
    try {
      const result = await startVerification(cleanedId);
      if (!result.success) throw new Error(verificationErrorMessage(result.code));

      const payload = (result.data ?? { playerId: cleanedId }) as VerificationPayload;
      const durationSeconds = Math.max(1, Math.ceil((payload.durationMs ?? 10 * 60 * 1000) / 1000));
      const startedAt = Date.now();
      try {
        localStorage.setItem(
          VERIFICATION_STORAGE_KEY,
          JSON.stringify({
            playerId: cleanedId,
            payload,
            startedAt,
            expiresAt: startedAt + VERIFICATION_STORAGE_TTL,
          } satisfies StoredVerification)
        );
      } catch (storageError) {
        console.error("VERIFICATION STORAGE ERROR:", storageError);
      }

      setVerificationActive(true);
      setVerificationPlayer(payload);
      setVerificationInstruction(payload.instruction || "Follow the verification task shown here, then return and check your verification.");
      setTimeLeft(durationSeconds);
      setSearchResult(null);
      setVerificationMessage("Verification started. Complete the task before the timer expires.");
    } catch (error) {
      setVerificationError(safeVerificationError(error, "Verification could not be started. Please try again later."));
    } finally {
      setVerificationLoading(false);
    }
  }

  async function handleCheckVerification() {
    setVerificationLoading(true);
    setVerificationError("");
    setVerificationMessage("");
    try {
      const result = await checkVerification();
      if (!result.success) throw new Error(verificationErrorMessage(result.code));
      clearStoredVerification();
      setVerificationActive(false);
      setVerificationPlayer(null);
      setVerificationInstruction("");
      setTimeLeft(null);
      setVerificationMessage("Verification successful. Your player account is now linked.");
      const currentAccount = await getCurrentAccount();
      setAccount(currentAccount);
    } catch (error) {
      setVerificationError(safeVerificationError(error, "Verification could not be completed. Please try again later."));
    } finally {
      setVerificationLoading(false);
    }
  }

  async function handleCancelVerification() {
    setVerificationLoading(true);
    setVerificationError("");
    try {
      const result = await cancelVerification();
      if (!result.success) throw new Error(verificationErrorMessage(result.code));
      clearStoredVerification();
      setVerificationActive(false);
      setVerificationPlayer(null);
      setVerificationInstruction("");
      setTimeLeft(null);
      setVerificationMessage("Verification cancelled.");
    } catch (error) {
      setVerificationError(safeVerificationError(error, "Verification could not be cancelled. Please try again later."));
    } finally {
      setVerificationLoading(false);
    }
  }

  useEffect(() => {
    if (!verificationActive || timeLeft === null) return;
    if (timeLeft <= 0) {
      clearStoredVerification();
      setVerificationActive(false);
      setVerificationPlayer(null);
      setVerificationInstruction("");
      setTimeLeft(null);
      setVerificationError("Verification expired. Start a new verification to try again.");
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((current) => current === null ? null : current - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [verificationActive, timeLeft]);

  async function handleRemovePlayer(id: string) {
    try {
      const success = await removePlayer(id);
      if (!success) {
        setVerificationError("Failed to remove player.");
        return;
      }
      setAccount(await getCurrentAccount());
    } catch (error) {
      console.error("REMOVE PLAYER ERROR:", error);
      setVerificationError("Failed to remove player.");
    }
  }

  if (loading) {
    return (
      <main className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <h1 className="text-4xl font-black uppercase tracking-[0.04em] sm:text-6xl">Verification</h1>
        <p className="mt-3 text-white/60">Loading your account...</p>
      </main>
    );
  }

  if (!account) {
    return (
      <main className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <h1 className="text-4xl font-black uppercase tracking-[0.04em] sm:text-6xl">Verification</h1>
        <p className="mt-3 text-white/60">Link your Misfitz player account to your Discord account.</p>
        <section className="mt-10 rounded-3xl border p-6 backdrop-blur-xl" style={{ borderColor: "rgba(248, 113, 113, 0.7)", backgroundColor: "rgba(248, 113, 113, 0.14)" }}>
          <h2 className="text-xl font-bold">Not logged in</h2>
          <p className="mt-2 text-white/70">You must be logged in to verify a player account.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8">
      <header className="mb-10">
        <h1 className="text-4xl font-black uppercase tracking-[0.04em] sm:text-6xl">Verification</h1>
        <p className="mt-3 text-white/60">Manage your linked Misfitz player accounts and verify new accounts.</p>
      </header>

      <div className="space-y-8">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="mt-2 text-2xl font-bold">Discord Account</h2>
          <p className="mt-4 text-white/60">Discord ID <span className="ml-2 font-semibold text-white">{account.discordId}</span></p>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="mt-2 text-2xl font-bold">Your Player Accounts</h2>
          {account.linkedAccounts.length === 0 ? (
            <p className="mt-4 text-white/60">No linked accounts.</p>
          ) : (
            <div className="mt-5 space-y-3">
              {account.linkedAccounts.map((linked) => (
                <div
                  key={linked.playerId}
                  className="rounded-2xl p-4"
                  style={{ border: "1px solid #263F59", backgroundColor: "#142334", borderRadius: "16px" }}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <p className="font-semibold">
                        {linked.verified ? (
                          <Link href={`/stats/#${encodeURIComponent(displayPlayerId(linked.playerId))}`} className="text-cyan-400 transition hover:text-cyan-300 hover:underline">
                            {displayPlayerId(linked.playerId)}
                          </Link>
                        ) : <span className="font-mono">{displayPlayerId(linked.playerId)}</span>}
                      </p>
                      <p className="text-sm text-white/60">Privacy: {linked.privacy} - Verification: {linked.verified ? "Verified" : "Not verified"}</p>
                    </div>
                    <button onClick={() => handleRemovePlayer(linked.playerId)} className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/20">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="mt-2 text-2xl font-bold">Verify Misfitz Account</h2>
          <p className="mt-2 text-white/60">Link a Misfitz player account to your Discord account. A random verification task will be assigned.</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              value={playerId}
              onChange={(event) => {
                setPlayerId(sanitizePlayerId(event.target.value));
                setSearchResult(null);
                setSearchError("");
                setVerificationError("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && isValidPlayerId(playerId) && !verificationActive && !verificationLoading) {
                  event.preventDefault();
                  searchPlayer();
                }
              }}
              placeholder="10-character Player ID"
              maxLength={10}
              autoComplete="off"
              spellCheck={false}
              disabled={verificationActive || verificationLoading}
              className="min-w-0 flex-1 rounded-xl px-4 py-3 text-white outline-none transition placeholder:text-white/40 disabled:opacity-50"
              style={{ border: "1px solid #263F59", backgroundColor: "#142334", color: "#FFFFFF" }}
            />
            <button onClick={searchPlayer} disabled={searchLoading || verificationActive || verificationLoading || !isValidPlayerId(playerId)} className="rounded-xl border border-white/10 bg-white/10 px-5 py-3 font-semibold transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40">
              {searchLoading ? "Searching..." : "Search Player"}
            </button>
          </div>

          {searchError && <div role="alert" className="mt-4 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">{searchError}</div>}

          {searchResult && !verificationActive && (
            <div
              className="mt-5 rounded-2xl p-5"
              style={{ border: "1px solid #263F59", backgroundColor: "#142334", borderRadius: "16px" }}
            >
              <p className="mt-2 text-xl font-bold">{searchResult.name || "Unknown Player"}</p>
              <p className="mt-1 font-mono text-sm text-white/60">{displayPlayerId(searchResult.id || playerId)}</p>
              <button onClick={handleStartVerification} disabled={verificationLoading} className="mt-5 rounded-xl border border-[#7CFF00]/40 bg-[#7CFF00] px-5 py-3 font-bold text-black transition hover:bg-[#9aff33] disabled:cursor-not-allowed disabled:opacity-40">
                {verificationLoading ? "Starting..." : "Start Verification"}
              </button>
            </div>
          )}

          {verificationActive && (
            <div
              className="mt-6 rounded-2xl p-5"
              style={{
                border: "1px solid rgba(124, 255, 0, 0.42)",
                backgroundColor: "rgba(124, 255, 0, 0.10)",
              }}
            >
              <p className="text-sm font-bold uppercase tracking-wider text-[#7CFF00]">Verification active</p>
              <p className="mt-3 text-lg font-semibold">{verificationPlayer?.playerName || verificationPlayer?.playerId}</p>
              {verificationPlayer?.misfit && <p className="mt-1 text-sm text-white/60">Assigned Misfit: {verificationPlayer.misfit}</p>}
              <div
                className="mt-4 rounded-xl p-4"
                style={{ border: "1px solid #263F59", backgroundColor: "#142334", borderRadius: "12px" }}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300/80">Your task</p>
                <p className="mt-2 leading-7 text-white">{verificationInstruction}</p>
              </div>
              {timeLeft !== null && (
                <div className="mt-5 flex items-center justify-between gap-4">
                  <span className="text-sm text-white/60">Time remaining</span>
                  <span className={`font-mono text-2xl font-bold tabular-nums ${timeLeft <= 30 ? "text-red-300" : "text-white"}`}>{formatTime(timeLeft)}</span>
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={handleCheckVerification} disabled={verificationLoading} className="rounded-xl border border-[#7CFF00]/40 bg-[#7CFF00] px-5 py-3 font-bold text-black transition hover:bg-[#9aff33] disabled:cursor-not-allowed disabled:opacity-40">
                  {verificationLoading ? "Checking..." : "Check Verification"}
                </button>
                <button onClick={handleCancelVerification} disabled={verificationLoading} className="rounded-xl border border-white/10 bg-white/10 px-5 py-3 font-semibold transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {verificationMessage && <div role="status" className="mt-5 rounded-2xl border border-[#7CFF00]/30 bg-[#7CFF00]/10 p-4 text-sm text-[#caff91]">{verificationMessage}</div>}
          {verificationError && <div role="alert" className="mt-5 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">{verificationError}</div>}
        </section>
      </div>
    </main>
  );
}
