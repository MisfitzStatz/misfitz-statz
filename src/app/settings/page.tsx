"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { API_URL, apiFetch } from "@/lib/api";

import AccountSettings from "./components/AccountSettings";
import LinkedAccounts from "./components/LinkedAccounts";
import LocalSettings from "./components/LocalSettings";
import DangerZone from "./components/DangerZone";
import EarlyAccess from "./components/EarlyAccess";
import SaveChangesBar from "./components/SaveChangesBar";

type PrivacyLevel =
  | "open"
  | "hidden"
  | "anonymous"
  | "private";

type ApiResult = { code?: number };

function getSettingsCodeMessage(code: number, action: "privacy" | "default"): string {
  const messages: Record<number, string> = {
    203: "This PlayerID is not linked to your account. Refresh the page and try again.",
    205: "Your account is suspended. Account settings cannot be changed.",
    206: "This PlayerID is restricted and cannot be changed.",
    400: "The submitted settings are invalid. Check your selection and try again.",
    104: "Your session has expired. Please sign in again.",
    105: "Your session is no longer valid. Please sign in again.",
    500: "The server encountered an internal error. Please try again later.",
    503: "The service is temporarily unavailable. Please try again later.",
    505: "This action is currently unavailable for this account.",
  };

  if (action === "privacy" && (code === 311 || code === 312)) {
    return code === 311 ? "Privacy settings saved." : "Your privacy settings are already up to date.";
  }
  if (action === "default" && code === 316) return "Default stats PlayerID updated.";
  if (action === "default" && code === 312) return "This PlayerID is already your default.";
  return messages[code] ?? "The request could not be completed. Please try again later.";
}

async function requestSettingsCode(url: string, init?: RequestInit): Promise<number> {
  const response = await apiFetch(url, {
    ...init,
    credentials: "include",
    cache: "no-store",
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const result = await response.json().catch(() => null) as ApiResult | null;
  return typeof result?.code === "number" ? result.code : response.status || 500;
}

export default function SettingsPage() {
const {
  loggedIn,
  account,
  loading,
  setAuth
} = useAuth();
  const [pendingPrivacy, setPendingPrivacy] =
    useState<Record<string, PrivacyLevel>>({});

  const [saving, setSaving] = useState(false);
  const [settingDefaultStats, setSettingDefaultStats] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const savedPrivacy = useMemo(() => {
    const result: Record<string, PrivacyLevel> = {};

    for (const linkedAccount of account?.linkedAccounts ?? []) {
      result[linkedAccount.playerId] =
        linkedAccount.privacy;
    }

    return result;
  }, [account]);

  const hasChanges =
    Object.keys(pendingPrivacy).length > 0;

  useEffect(() => {
    if (!account) {
      setPendingPrivacy({});
      return;
    }

    setPendingPrivacy({});
  }, [account]);

  function setPrivacy(
    playerId: string,
    privacy: PrivacyLevel
  ) {
    const savedValue = savedPrivacy[playerId];

    setPendingPrivacy((current) => {
      const next = {
        ...current
      };

      if (privacy === savedValue) {
        delete next[playerId];
      } else {
        next[playerId] = privacy;
      }

      return next;
    });

    setSaveMessage("");
  }

  async function handleSetDefaultStats(playerId: string) {
    if (!account || settingDefaultStats) return;
    setSettingDefaultStats(true);
    setSaveMessage("");

    try {
      const code = await requestSettingsCode(`${API_URL}/auth/default-stats`, {
        method: "PUT",
        body: JSON.stringify({ playerId }),
      });
      if (code !== 316 && code !== 312) {
        setSaveMessage(getSettingsCodeMessage(code, "default"));
        return;
      }

      setAuth({
        ...account,
        linkedAccounts: account.linkedAccounts.map((linkedAccount) => ({
          ...linkedAccount,
          defaultStats: linkedAccount.playerId === playerId,
        })),
      });
      setSaveMessage(getSettingsCodeMessage(code, "default"));
    } catch (error) {
      console.error(error);
      setSaveMessage("Could not update the default stats account.");
    } finally {
      setSettingDefaultStats(false);
    }
  }

  function resetChanges() {
    setPendingPrivacy({});
    setSaveMessage("");
  }

  async function saveChanges() {
    if (!account || !hasChanges || saving) {
      return;
    }

    setSaving(true);
    setSaveMessage("");

    try {
      const changes = Object.entries(
        pendingPrivacy
      );

      for (const [playerId, privacy] of changes) {
        const code = await requestSettingsCode(`${API_URL}/auth/privacy`, {
          method: "PATCH",
          body: JSON.stringify({ playerId, privacy }),
        });

        if (code !== 311 && code !== 312) {
          throw new Error(getSettingsCodeMessage(code, "privacy"));
        }
      }

      const updatedLinkedAccounts =
        account.linkedAccounts.map((linkedAccount) => {
          const newPrivacy =
            pendingPrivacy[linkedAccount.playerId];

          if (newPrivacy === undefined) {
            return linkedAccount;
          }

          return {
            ...linkedAccount,
            privacy: newPrivacy
          };
        });

      setAuth({
        ...account,
        linkedAccounts: updatedLinkedAccounts
      });

      setPendingPrivacy({});
      setSaveMessage("Changes saved.");
    } catch (error) {
      console.error(error);

      setSaveMessage(
        "Some changes could not be saved. Please try again later."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-white">
        <section className="mx-auto max-w-7xl px-6 py-16">
          <h1 className="text-5xl font-black uppercase tracking-wider md:text-6xl">
            Settings
          </h1>

          <p className="mt-4 text-white/60">
            Loading...
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden"/>

      <section className="relative z-10 mx-auto max-w-5xl px-6 py-12 pb-32">
        {/* PAGE HEADER */}
        <div>
          <h1 className="text-4xl font-black uppercase tracking-[0.04em] sm:text-6xl">
            Settings
          </h1>

          <p className="mt-3 text-white/60">
            Manage your Misfitz Statz account and
            website settings.
          </p>
        </div>

        {/* ACCOUNT STANDING / FLAGS */}
        <div className="mt-10"><AccountSettings loggedIn={loggedIn} /></div>

        {/* LINKED ACCOUNTS */}
        {loggedIn && account && (
          <div className="mt-8">
            <LinkedAccounts
              linkedAccounts={account.linkedAccounts}
              pendingPrivacy={pendingPrivacy}
              onPrivacyChange={setPrivacy}
              onSetDefaultStats={handleSetDefaultStats}
              settingDefaultStats={settingDefaultStats}
            />
          </div>
        )}

        {/* LOCAL SETTINGS */}
        <div className="mt-8">
          <LocalSettings />
        </div>

        {/* DANGER ZONE */}
        <div className="mt-8">
          <DangerZone loggedIn={loggedIn} />
        </div>

        {/* SAVE BAR */}
        <div className="mt-8">
          <EarlyAccess loggedIn={loggedIn} account={account} />
        </div>
      </section>

      {/* SAVE BAR */}
      {hasChanges && (
        <SaveChangesBar
          saving={saving}
          message={saveMessage}
          onReset={resetChanges}
          onSave={saveChanges}
        />
      )}
    </main>
  );
}