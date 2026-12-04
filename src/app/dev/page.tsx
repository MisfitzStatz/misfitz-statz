"use client";

import { useEffect, useState, type ReactNode } from "react";
import { API_URL } from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";
import type { Account } from "@/lib/auth";

const TEST_DISCORD_ID = "0000000000000000000";
const RECENT_SEARCHES_DEFAULT = ["0YveQ5VDWh", "Bgs6YtHPA8", "6fOBbCjKa5", "S5GGcQpbzT"];

function isDevAccount(account: Account | null) {
  return Boolean(
    account?.isDevAccount === true ||
    (account?.provider === "dev" && account?.discordId === TEST_DISCORD_ID)
  );
}



async function fetchDevSessionAccount(): Promise<Account | null> {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });
  const payload = await response.json().catch(() => null) as
    | {
        code?: number;
        content?: { loggedIn?: boolean; account?: Account };
        loggedIn?: boolean;
        account?: Account;
      }
    | null;

  const data = payload?.content ?? payload;
  if (!response.ok || !payload || (payload.code !== 200 && payload.code !== 104 && payload.code !== 105)) {
    throw new Error(`Could not refresh the session (code ${payload?.code ?? response.status}).`);
  }
  if (payload.code !== 200 || data?.loggedIn !== true) return null;
  return data.account ?? null;
}
function toLocalDateTimeValue(date: Date) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 16);
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="mt-2 text-2xl font-bold">{title}</h2>
      {description && <p className="mt-2 text-sm leading-6 text-white/60">{description}</p>}
      {children}
    </section>
  );
}

export default function DevPage() {
  const { account, setAuth, loggedIn, loading } = useAuth();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const devMode = isDevAccount(account);

  const [maintenanceEnabled, setMaintenanceEnabled] = useState(false);
  const [maintenanceDate, setMaintenanceDate] = useState(() =>
    toLocalDateTimeValue(new Date(Date.now() + 15 * 60 * 1000))
  );
  const [banned, setBanned] = useState(false);
  const [recentSearches, setRecentSearches] = useState(
    JSON.stringify(RECENT_SEARCHES_DEFAULT, null, 2)
  );
  const [loginDisclaimer, setLoginDisclaimer] = useState(false);
  const [storageMessage, setStorageMessage] = useState("");
  const [storageError, setStorageError] = useState("");
  const [currentServerBackIn, setCurrentServerBackIn] = useState("Not set");

  useEffect(() => {
    try {
      const storedMaintenance = localStorage.getItem("server_back_in");
      setCurrentServerBackIn(
        storedMaintenance ? new Date(Number(storedMaintenance) * 1000).toLocaleString() : "Not set"
      );
      if (storedMaintenance !== null) {
        const timestamp = Number(storedMaintenance);
        if (Number.isFinite(timestamp) && timestamp > 0) {
          setMaintenanceEnabled(true);
          setMaintenanceDate(toLocalDateTimeValue(new Date(timestamp * 1000)));
        }
      }

      setBanned(localStorage.getItem("login_disclaimer_v2") === "true");
      const storedSearches = localStorage.getItem("misfitz_recent_searches");
      if (storedSearches !== null) {
        try {
          setRecentSearches(JSON.stringify(JSON.parse(storedSearches), null, 2));
        } catch {
          setRecentSearches(storedSearches);
        }
      }
      setLoginDisclaimer(localStorage.getItem("login_disclaimer") === "true");
    } catch (cause) {
      console.error("Could not read local storage:", cause);
      setStorageError("Could not read local storage in this browser.");
    }
  }, []);

  async function toggleDevMode() {
    if (busy) return;
    setBusy(true);
    setMessage("");
    setError("");

    try {
      const endpoint = devMode ? "/auth/test-logout" : "/auth/dev-login";
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        credentials: "include",
        cache: "no-store",
      });
      const payload = await response.json().catch(() => null) as
        | { code?: number; isDevAccount?: boolean }
        | null;

      const expectedCode = devMode ? 101 : 100;
      if (!response.ok || payload?.code !== expectedCode) {
        const code = payload?.code ?? response.status;
        const messages: Record<number, string> = {
          500: "The Dev account is not configured correctly on the server.",
          503: "The Dev account is currently unavailable. Check the server configuration.",
          505: "The current session cannot be switched out of Dev Mode.",
        };
        throw new Error(messages[code] ?? `Dev Mode request failed (code ${code}).`);
      }

      if (!devMode && payload?.isDevAccount !== true) {
        throw new Error("You should be logged in as a dev account.");
      }

      const nextAccount = await fetchDevSessionAccount();
      if (!devMode && !isDevAccount(nextAccount)) {
        throw new Error("The server accepted Dev Mode, but /auth/me did not return the Dev account.");
      }
      if (devMode && isDevAccount(nextAccount)) {
        throw new Error("The server accepted the logout, but /auth/me still returns the Dev account.");
      }

      setAuth(nextAccount);
      setMessage(
        devMode
          ? "Dev Mode disabled. The previous session was restored if one existed."
          : "Dev Mode enabled. You are now using the shared Dev account."
      );
    } catch (cause) {
      // Refresh the displayed account after either a successful cookie change or a real error.
      try {
        setAuth(await fetchDevSessionAccount());
      } catch {
        // Keep the original, more useful error.
      }
      setError(cause instanceof Error ? cause.message : "Could not change Dev Mode.");
    } finally {
      setBusy(false);
    }
  }

  function saveMaintenance() {
    setStorageMessage("");
    setStorageError("");
    try {
      if (!maintenanceEnabled) {
        localStorage.removeItem("server_back_in");
        setCurrentServerBackIn("Not set");
        setStorageMessage("Server maintenance disabled. server_back_in was removed.");
        return;
      }

      const selectedDate = new Date(maintenanceDate);
      if (!maintenanceDate || Number.isNaN(selectedDate.getTime())) {
        throw new Error("Choose a valid maintenance end time.");
      }
      const timestamp = Math.floor(selectedDate.getTime() / 1000);
      if (timestamp <= Math.floor(Date.now() / 1000)) {
        throw new Error("The maintenance timestamp must be in the future.");
      }

      localStorage.setItem("server_back_in", String(timestamp));
      setCurrentServerBackIn(selectedDate.toLocaleString());
      setStorageMessage(`Maintenance enabled until ${selectedDate.toLocaleString()}.`);
    } catch (cause) {
      setStorageError(cause instanceof Error ? cause.message : "Could not update maintenance setting.");
    }
  }

  function saveBanned() {
    setStorageMessage("");
    setStorageError("");
    try {
      if (banned) localStorage.setItem("login_disclaimer_v2", "true");
      else localStorage.removeItem("login_disclaimer_v2");
      setStorageMessage(banned ? "Suspended overlay enabled in this browser." : "Suspended overlay disabled in this browser.");
    } catch {
      setStorageError("Could not update login_disclaimer_v2.");
    }
  }

  function saveRecentSearches() {
    setStorageMessage("");
    setStorageError("");
    try {
      const parsed: unknown = JSON.parse(recentSearches);
      if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === "string")) {
        throw new Error("Recent searches must be a JSON array containing only strings.");
      }
      localStorage.setItem("misfitz_recent_searches", JSON.stringify(parsed));
      setRecentSearches(JSON.stringify(parsed, null, 2));
      setStorageMessage("Recent searches saved.");
    } catch (cause) {
      setStorageError(cause instanceof Error ? cause.message : "Could not save recent searches.");
    }
  }

  function saveLoginDisclaimer() {
    setStorageMessage("");
    setStorageError("");
    try {
      if (loginDisclaimer) localStorage.setItem("login_disclaimer", "true");
      else localStorage.removeItem("login_disclaimer");
      setStorageMessage(loginDisclaimer ? "Login disclaimer accepted in this browser." : "Login disclaimer reset in this browser.");
    } catch {
      setStorageError("Could not update login_disclaimer.");
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-white">
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-12 pb-20">
        <div>
          <h1 className="text-5xl font-black uppercase tracking-wider md:text-6xl">Dev Mode</h1>
        </div>

        <Section
          title={devMode ? "Dev Mode is active" : "Dev Mode is inactive"}
          description={
            devMode
              ? "You are currently using the shared Dev account. Disabling Dev Mode attempts to restore your previous session."
              : ""
          }
        >
          {!loggedIn && !loading && (
            <p className="mt-3 text-sm text-amber-300">
              Enabling Dev Mode switches your session to the shared developer account. Using it might break your cookies or local storage. Use at your own risk.
            </p>
          )}
          <button
            type="button"
            onClick={toggleDevMode}
            disabled={busy || loading}
            className="mt-6 rounded-xl bg-[#7CFF00] px-5 py-3 font-bold text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "Working…" : devMode ? "Disable Dev Mode" : "Enable Dev Mode"}
          </button>
          {message && <p role="status" className="mt-5 text-sm font-semibold text-lime-300">{message}</p>}
          {error && <p role="alert" className="mt-5 text-sm font-semibold text-red-300">{error}</p>}
        </Section>

        <Section
          title="Server maintenance"
          description={`Control server_back_in timestamp Current value: ${currentServerBackIn}.`}
        >
          <label className="mt-5 flex items-center gap-3 text-sm font-semibold">
            <input
              type="checkbox"
              checked={maintenanceEnabled}
              onChange={(event) => setMaintenanceEnabled(event.target.checked)}
              className="h-4 w-4 accent-[#7CFF00]"
            />
             CAUTION: When enabled you may need to reset your local storage. Enable maintenance screen on this browser
          </label>
          <label className="mt-4 block text-sm text-white/70">
            Server back online at
            <input
              type="datetime-local"
              value={maintenanceDate}
              onChange={(event) => setMaintenanceDate(event.target.value)}
              disabled={!maintenanceEnabled}
              className="mt-2 block w-full max-w-sm rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-white disabled:opacity-40"
            />
          </label>
          <button
            type="button"
            onClick={saveMaintenance}
            className="mt-5 rounded-xl bg-[#7CFF00] px-5 py-3 font-bold text-black hover:bg-lime-300"
          >
            Save setting
          </button>
        </Section>

        <Section
          title="Suspended account simulation"
          description='Controls suspension state.'
        >
          <label className="mt-5 flex items-center gap-3 text-sm font-semibold">
            <input
              type="checkbox"
              checked={banned}
              onChange={(event) => setBanned(event.target.checked)}
              className="h-4 w-4 accent-[#F87171]"
            />
            CAUTION: When enabled you may need to reset your local storage. 
          </label>
          <button
            type="button"
            onClick={saveBanned}
            className="mt-5 rounded-xl bg-red-500/20 px-5 py-3 font-bold text-red-200 hover:bg-red-500/30"
          >
            Save setting
          </button>
        </Section>

        <Section
          title="Recent searches"
          description="Edit misfitz_recent_searches."
        >
          <textarea
            value={recentSearches}
            onChange={(event) => setRecentSearches(event.target.value)}
            rows={7}
            spellCheck={false}
            className="mt-5 block w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 font-mono text-sm text-white"
          />
          <button
            type="button"
            onClick={saveRecentSearches}
            className="mt-5 rounded-xl bg-[#7CFF00] px-5 py-3 font-bold text-black hover:bg-lime-300"
          >
            Save recent searches
          </button>
        </Section>

        <Section
          title="Login disclaimer"
          description="Control login_disclaimer."
        >
          <label className="mt-5 flex items-center gap-3 text-sm font-semibold">
            <input
              type="checkbox"
              checked={loginDisclaimer}
              onChange={(event) => setLoginDisclaimer(event.target.checked)}
              className="h-4 w-4 accent-[#7CFF00]"
            />
            Mark login disclaimer as accepted
          </label>
          <button
            type="button"
            onClick={saveLoginDisclaimer}
            className="mt-5 rounded-xl bg-[#7CFF00] px-5 py-3 font-bold text-black hover:bg-lime-300"
          >
            Save setting
          </button>
        </Section>

        {(storageMessage || storageError) && (
          <div
            role={storageError ? "alert" : "status"}
            className="mt-6 rounded-2xl border p-4 text-sm font-semibold"
            style={{
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: storageError ? "#F87171" : "#7CFF00",
              backgroundColor: storageError
                ? "rgba(248, 113, 113, 0.14)"
                : "rgba(124, 255, 0, 0.14)",
              color: storageError ? "#FECACA" : "#D9F99D",
            }}
          >
            {storageError || storageMessage}
          </div>
        )}
      </section>
    </main>
  );
}
