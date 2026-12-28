"use client";

import { useMemo, useState } from "react";

import { API_ERROR_CODES, API_SUCCESS_CODES, type ApiErrorCode } from "@/lib/apiErrors";

type ErrorCode = ApiErrorCode;
const errorCodes: ErrorCode[] = API_ERROR_CODES;

const successCodes = API_SUCCESS_CODES;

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