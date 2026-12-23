"use client";

import { useMemo, useState } from "react";

type ErrorCode = {
  code: number;
  name: string;
  message: string;
  category: "Login" | "Account" | "Verification & PlayerID Settings" | "Stats" | "Leaderboards" | "Server" | "More";
};

const errorCodes: ErrorCode[] = [
  { code: 100, name: "Login Success", message: "Login completed successfully.", category: "Login" },
  { code: 101, name: "Logout Success", message: "You have been logged out successfully.", category: "Login" },
  { code: 102, name: "Login errored", message: "The login process failed. Please try again.", category: "Login" },
  { code: 103, name: "Login cancelled", message: "The login process was cancelled.", category: "Login" },
  { code: 104, name: "Not logged in", message: "You are not currently logged in.", category: "Login" },
  { code: 105, name: "Login expired", message: "Your login session has expired. Please sign in again.", category: "Login" },

  { code: 200, name: "Logged in", message: "Your account is logged in.", category: "Account" },
  { code: 201, name: "Account created", message: "Your account was created successfully.", category: "Account" },
  { code: 202, name: "Account deleted", message: "Your account has been deleted.", category: "Account" },
  { code: 203, name: "Not allowed to change these account settings", message: "You are not allowed to change these account settings.", category: "Account" },
  { code: 204, name: "Account not found", message: "The requested account could not be found.", category: "Account" },
  { code: 205, name: "Account suspended", message: "Your account is suspended.", category: "Account" },
  { code: 206, name: "Not allowed - Account flagged", message: "This action is unavailable because the account has been flagged.", category: "Account" },

  { code: 300, name: "Verification succeeded", message: "PlayerID verification completed successfully.", category: "Verification & PlayerID Settings" },
  { code: 301, name: "Verification started", message: "The verification process has started.", category: "Verification & PlayerID Settings" },
  { code: 302, name: "Verification cancelled", message: "The verification process was cancelled.", category: "Verification & PlayerID Settings" },
  { code: 303, name: "PlayerID already verified", message: "This PlayerID is already verified.", category: "Verification & PlayerID Settings" },
  { code: 304, name: "Verification process not found", message: "No active verification process was found.", category: "Verification & PlayerID Settings" },
  { code: 305, name: "Verification failed", message: "PlayerID verification failed. Check the requirements and try again.", category: "Verification & PlayerID Settings" },
  { code: 306, name: "Conflict with active Verification process", message: "Another verification process is already active.", category: "Verification & PlayerID Settings" },
  { code: 307, name: "Failed to reach verification server", message: "The verification server could not be reached. Please try again later.", category: "Verification & PlayerID Settings" },
  { code: 310, name: "Privacy Settings loaded", message: "Your privacy settings were loaded successfully.", category: "Verification & PlayerID Settings" },
  { code: 311, name: "Privacy Settings saved", message: "Your privacy settings were saved successfully.", category: "Verification & PlayerID Settings" },
  { code: 312, name: "Nothing to do - No changes", message: "Your settings are already up to date.", category: "Verification & PlayerID Settings" },
  { code: 313, name: "Failed to load PlayerIDs", message: "Your linked PlayerIDs could not be loaded. Refresh the page and try again.", category: "Verification & PlayerID Settings" },
  { code: 314, name: "Failed to save settings", message: "Your settings could not be saved. Please try again.", category: "Verification & PlayerID Settings" },
  { code: 315, name: "PlayerID removed from connection", message: "The PlayerID was successfully removed from your account.", category: "Verification & PlayerID Settings" },
  { code: 316, name: "Set as default PlayerID", message: "This PlayerID is now your default stats account.", category: "Verification & PlayerID Settings" },
  { code: 317, name: "Tracking enabled for this PlayerID", message: "Tracking has been enabled for this PlayerID.", category: "Verification & PlayerID Settings" },
  { code: 318, name: "Failed to enable tracking or set as default PlayerID", message: "Tracking could not be enabled or this PlayerID could not be set as default.", category: "Verification & PlayerID Settings" },
  { code: 319, name: "Tracking or default PlayerID reset", message: "Tracking or the default PlayerID setting was reset.", category: "Verification & PlayerID Settings" },
  { code: 320, name: "Early access enabled", message: "Early access has been enabled.", category: "Verification & PlayerID Settings" },
  { code: 321, name: "Failed to enable early access", message: "Failed to enable early access.", category: "Verification & PlayerID Settings" },

  { code: 400, name: "Invalid request", message: "The request contains invalid or missing information.", category: "Stats" },
  { code: 401, name: "Stats loaded", message: "Player statistics were loaded successfully.", category: "Stats" },
  { code: 402, name: "Failed to reach stats server", message: "The stats server could not be reached. Please try again later.", category: "Stats" },
  { code: 403, name: "PlayerID private or suspended", message: "This PlayerID is private, suspended, or otherwise unavailable.", category: "Stats" },
  { code: 404, name: "Not found", message: "The requested resource could not be found.", category: "Stats" },
  { code: 405, name: "Game API not available", message: "The game API is currently unavailable.", category: "Stats" },
  { code: 406, name: "Rate limit reached", message: "Too many requests were made. Please wait before trying again.", category: "Stats" },
  { code: 407, name: "Not enough stats to display", message: "There is not enough player data to display these statistics.", category: "Stats" },
  { code: 408, name: "Data corrupted", message: "The received player data is corrupted and cannot be displayed.", category: "Stats" },

  { code: 600, name: "Leaderboard loaded", message: "Leaderboard data was loaded successfully.", category: "Leaderboards" },
  { code: 601, name: "Leaderboard data corrupted", message: "The leaderboard data is corrupted and cannot be displayed.", category: "Leaderboards" },
  { code: 602, name: "Failed to reach Leaderboard server", message: "The leaderboard server could not be reached. Please try again later.", category: "Leaderboards" },
  { code: 603, name: "Not allowed to show this Leaderboard", message: "You are not allowed to view this leaderboard.", category: "Leaderboards" },
  { code: 604, name: "Leaderboard not found", message: "No leaderboard was found for this category or season.", category: "Leaderboards" },

  { code: 500, name: "Internal error", message: "An internal server error occurred. Please try again later.", category: "Server" },
  { code: 501, name: "Not implemented", message: "This functionality has not been implemented.", category: "Server" },
  { code: 502, name: "Bad Gateway", message: "The server received an invalid response from an upstream service.", category: "Server" },
  { code: 503, name: "Maintenance", message: "The service is temporarily unavailable due to maintenance.", category: "Server" },
  { code: 504, name: "Gateway timeout", message: "An upstream service took too long to respond.", category: "Server" },
  { code: 505, name: "Not supported / Conflict with server policy", message: "This request is not supported or conflicts with server policy.", category: "Server" },
  { code: 506, name: "Request or output too big", message: "The request or generated response is too large.", category: "Server" },
  { code: 507, name: "Failed to store data", message: "The server could not store the requested data.", category: "Server" },
  { code: 508, name: "Server overloaded", message: "The server is currently overloaded. Please try again later.", category: "Server" },
  { code: 509, name: "Bandwidth exceeded", message: "The server has exceeded its available bandwidth.", category: "Server" },

  { code: 99, name: "Operation successful", message: "The requested operation completed successfully.", category: "More" },
  { code: 800, name: "Database Error", message: "A database error occurred. Please try again later.", category: "More" },
];

const successCodes = new Set([
  100, 101,
  200, 201,
  300, 301, 302, 310, 311, 312, 315, 316, 317, 319, 320,
  401,
  600,
  99,
]);

function getCodeBadgeClass(code: number): string {
  if (successCodes.has(code)) {
    return "border-[#7CFF00]/20 bg-[#7CFF00]/10 text-[#7CFF00]";
  }

  if (code >= 500 || code === 800) {
    return "border-red-400/20 bg-red-400/10 text-red-300";
  }

  return "border-yellow-400/20 bg-yellow-400/10 text-yellow-300";
}

const categoryOrder: ErrorCode["category"][] = [
  "Login",
  "Account",
  "Verification & PlayerID Settings",
  "Stats",
  "Leaderboards",
  "Server",
  "More",
];

export default function ErrorCodesPage() {
  const [search, setSearch] = useState("");

  const filteredCodes = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return errorCodes;
    }

    return errorCodes.filter((item) => {
      return (
        item.name.toLowerCase().includes(query) || item.code.toString().includes(query) ||
        item.message.toLowerCase().includes(query) ||
        false ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [search]);

  const groupedCodes = useMemo(() => {
    return categoryOrder
      .map((category) => ({
        category,
        items: filteredCodes.filter(
          (item) => item.category === category
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredCodes]);

return (
<main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-white">
    <section className="relative mx-auto max-w-6xl px-6 pt-10 text-center">
      <h1 className="text-6xl font-black uppercase leading-none">
        ERROR{" "}
        <span className="bg-gradient-to-r from-[#7CFF00] to-[#00D9FF] bg-clip-text text-transparent">
        CODES
        </span>
    </h1>

    <p className="mx-auto mt-5 max-w-3xl text-lg text-white/70">
        Search by API response code, name or message.
    </p>
    </section>

    <section className="relative mx-auto max-w-6xl px-6 py-10">
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
        <label
        htmlFor="error-code-search"
        className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-white/50"
        >
        </label>

        <div className="relative">
        <input
            id="error-code-search"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search API code, name or message..."
            className="w-full rounded-2xl border border-white/10 bg-[#0b1220]/70 px-5 py-4 text-white outline-none placeholder:text-white/30 transition focus:border-[#7CFF00]/40 focus:ring-1 focus:ring-[#7CFF00]/20"
        />
        </div>

        <div className="mt-3 flex items-center justify-between text-sm text-white/40">
        <span>
            {filteredCodes.length}{" "}
            {filteredCodes.length === 1 ? "result" : "results"}
        </span>

        {search && (
            <button
            type="button"
            onClick={() => setSearch("")}
            className="transition hover:text-white"
            >
            Clear search
            </button>
        )}
        </div>
    </div>
    </section>

    <section className="relative mx-auto max-w-6xl px-6 pb-16">
    {filteredCodes.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-xl">
        <h2 className="text-2xl font-bold">
            No error codes found
        </h2>

        <p className="mt-3 text-white/60">
            Try searching for another API code, name or message.
        </p>
        </div>
    ) : (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="hidden grid-cols-[140px_minmax(280px,1fr)_minmax(300px,1.5fr)] border-b border-white/10 bg-white/[0.03] px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white/50 md:grid">
            <div>API Code</div>
            <div></div>
            <div>Message</div>
        </div>

        {groupedCodes.map((group) => (
            <div key={group.category}>
            <div className="border-b border-white/10 bg-white/[0.02] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#7CFF00]">
                {group.category}
            </div>

            {group.items.map((item) => (
                <div
                key={item.code}
                className="border-b border-white/5 last:border-0"
                >
                <div className="hidden grid-cols-[140px_minmax(280px,1fr)_minmax(300px,1.5fr)] items-center px-6 py-5 md:grid">
                    <div>
                    <span
                        className={`inline-flex rounded-lg border px-3 py-1.5 font-mono text-sm font-bold ${getCodeBadgeClass(item.code)}`}
                    >
                        {item.code}
                    </span>
                    </div>

                    <div className="font-mono text-sm font-semibold text-[#00D9FF]">
                    </div>

                    <div className="text-white/70">
                    {item.message}
                    </div>
                </div>

                <div className="flex flex-col gap-3 px-5 py-5 md:hidden">
                    <div className="flex items-center justify-between gap-4">
                    <span
                        className={`inline-flex rounded-lg border px-3 py-1.5 font-mono text-sm font-bold ${getCodeBadgeClass(item.code)}`}
                    >
                        Code {item.code}
                    </span>

                    <span className="font-mono text-xs text-white/40">
                        {item.category}
                    </span>
                    </div>

                    <div className="font-mono text-sm font-semibold text-[#00D9FF]">
                    {item.code}
                    </div>

                    <div className="text-sm leading-relaxed text-white/70">
                    {item.message}
                    </div>
                </div>
                </div>
            ))}
            </div>
        ))}
        </div>
    )}
    </section>

    <section className="relative mx-auto max-w-6xl px-6 pb-12">
    </section>
</main>
);
}