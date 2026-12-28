import { API_URL, apiFetch } from "@/lib/api";
import { notifyAuthInvalid } from "@/lib/authEvents";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";

export interface LinkedAccount {
  playerId: string;
  verified: boolean;
  privacy: "open" | "hidden" | "anonymous" | "private";
  defaultStats?: boolean;
}

export interface Account {
  discordId: string;
  linkedAccounts: LinkedAccount[];
  achievements?: unknown[];
  createdAt?: string | null;
  lastLogin?: string | null;
}

interface MeResponse {
  loggedIn: boolean;
  flags?: string[];
  account?: Account;
}

function clearStatsResponseCache(): void {
  try {
    for (let index = window.localStorage.length - 1; index >= 0; index -= 1) {
      const key = window.localStorage.key(index);
      if (key?.startsWith("misfitz_stats_response_v5:") ||
          key?.startsWith("misfitz_stats_response_v4:") ||
          key?.startsWith("misfitz_stats_response_v3:") ||
          key?.startsWith("misfitz_stats_response_v2:")) {
        window.localStorage.removeItem(key);
      }
    }
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
}

const TEST_DISCORD_ID = "0000000000000000000";

export function isDevAccount(account: Account | null): boolean {
  return Boolean(account?.discordId === TEST_DISCORD_ID);
}

export class SuspendedAccountError extends Error {
  constructor() {
    super("Account suspended (code 205).");
    this.name = "SuspendedAccountError";
  }
}

export interface VerificationData {
  playerId: string;
  playerName?: string;
}

export interface VerificationResult {
  success: boolean;
  code: string;
  data?: VerificationData;
}

export async function authFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const response = await apiFetch(input, {
    ...init,
    credentials: "include",
    cache: "no-store",
  });
  if (response.status === 401) notifyAuthInvalid();
  return response;
}

export async function getCurrentAccount(): Promise<Account | null> {
  const response = await apiFetch(`${API_URL}/auth/me`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });
  const result = await readApiResponse<MeResponse>(response);
  if (isApiCode(result, 205) || result.content?.flags?.includes("suspended")) throw new SuspendedAccountError();
  if (!response.ok && !isApiCode(result, 200)) {
    throw new Error("Your account information could not be loaded. Please try again later.");
  }
  if (!isApiCode(result, 200)) return null;
  const data = result.content;
  if (!data?.loggedIn) return null;
  return data.account ?? null;
}

export async function logout(): Promise<void> {
  const response = await apiFetch(`${API_URL}/auth/logout`, {
    credentials: "include",
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Logout failed.");
  clearStatsResponseCache();
}

export async function revokeAllSessions(): Promise<boolean> {
  const response = await authFetch(`${API_URL}/auth/sessions`, { method: "DELETE" });
  if (!response.ok) return false;
  const result = await readApiResponse(response);
  if (!isApiCode(result, 101)) return false;
  clearStatsResponseCache();
  notifyAuthInvalid();
  return true;
}

export async function startVerification(playerId: string): Promise<VerificationResult> {
  const response = await authFetch(`${API_URL}/auth/verify/start/${playerId}`);
  const result = await readApiResponse<VerificationData>(response);
  return { success: isApiCode(result, 301), code: String(result.code), data: result.content ?? undefined };
}

export async function checkVerification(): Promise<VerificationResult> {
  const response = await authFetch(`${API_URL}/auth/verify/check`);
  const result = await readApiResponse<VerificationData>(response);
  return { success: isApiCode(result, 300), code: String(result.code), data: result.content ?? undefined };
}

export async function cancelVerification(): Promise<VerificationResult> {
  const response = await authFetch(`${API_URL}/auth/verify`, { method: "DELETE" });
  const result = await readApiResponse<VerificationData>(response);
  return { success: isApiCode(result, 302), code: String(result.code), data: result.content ?? undefined };
}

export async function removePlayer(playerId: string): Promise<boolean> {
  const response = await authFetch(`${API_URL}/auth/player/${encodeURIComponent(playerId)}`, { method: "DELETE" });
  if (!response.ok) return false;
  const result = await readApiResponse(response);
  return isApiCode(result, 315);
}

export async function deleteAccount(): Promise<boolean> {
  const response = await authFetch(`${API_URL}/auth/account`, { method: "DELETE" });
  if (!response.ok) return false;
  const result = await readApiResponse(response);
  const deleted = isApiCode(result, 202);
  if (deleted) clearStatsResponseCache();
  return deleted;
}

export async function setDefaultStatsAccount(playerId: string): Promise<boolean> {
  const response = await authFetch(`${API_URL}/auth/default-stats`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ playerId }),
  });
  if (!response.ok) return false;
  const result = await readApiResponse(response);
  return isApiCode(result, 316, 312);
}

export async function updatePrivacy(playerId: string, privacy: LinkedAccount["privacy"]): Promise<boolean> {
  const response = await authFetch(`${API_URL}/auth/privacy`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ playerId, privacy }),
  });
  if (!response.ok) return false;
  const result = await readApiResponse(response);
  return isApiCode(result, 311, 312);
}
