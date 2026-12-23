"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";

type ServiceStatus = "operational" | "degraded" | "outage" | "checking" | "unknown";

interface Service {
  id: string;
  name: string;
  href?: string;
  status: ServiceStatus;
}

interface ServiceGroup {
  id: string;
  name: string;
  services: Service[];
}

interface CheckResult {
  status: Exclude<ServiceStatus, "checking">;
}

const websiteTargets = [
  {
    id: "onlyfitz",
    name: "onlyfitz.misfitzstatz.com",
    url: "https://onlyfitz.misfitzstatz.com/",
  },
  {
    id: "support",
    name: "support.misfitzstatz.com",
    url: "https://support.misfitzstatz.com/",
  },
  {
    id: "app",
    name: "App Version",
    url: "https://app.misfitzstatz.com/",
  },
] as const;

const initialGroups: ServiceGroup[] = [
  {
    id: "websites",
    name: "Websites",
    services: [
      {
        id: "onlyfitz",
        name: "onlyfitz.misfitzstatz.com",
        href: "https://onlyfitz.misfitzstatz.com/",
        status: "unknown",
      },
      {
        id: "support",
        name: "support.misfitzstatz.com",
        href: "https://support.misfitzstatz.com/",
        status: "unknown",
      },
      {
        id: "app",
        name: "App Version",
        href: "https://app.misfitzstatz.com/",
        status: "outage",
      }
    ],
  },
  {
    id: "api",
    name: "API",
    services: [
      { id: "game-api", name: "Game API", status: "unknown" },
      { id: "misfitzstatz-api", name: "MisfitzStatz API", status: "unknown" },
    ],
  },
  {
    id: "discord-bots",
    name: "Discord Bot",
    services: [
      { id: "antiherohelper", name: "AntiheroHelper", status: "unknown" },
      { id: "misfitzstatz-bot", name: "MisfitzStatz", status: "outage" },
      {
        id: "community-plus",
        name: "MisfitzStatz Community Plus",
        status: "outage",
      },
    ],
  },
];

const apiFeatures: Service[] = [
  { id: "leaderboards", name: "Leaderboards", status: "unknown" },
  { id: "meta", name: "Meta", status: "unknown" },
  { id: "login", name: "Login", status: "unknown" },
  { id: "privacy-settings", name: "Privacy Settings", status: "unknown" },
  { id: "creator-tools", name: "Creator Tools", status: "unknown" },
  { id: "reports", name: "Reports", status: "unknown" },
  { id: "verification", name: "Verification", status: "unknown" },
  { id: "streamer-tools", name: "Streamer Tools", status: "unknown" },
  { id: "tracking", name: "Tracking (Coming soon)", status: "outage" },
];

const STATUS_COLORS: Record<ServiceStatus, string> = {
  operational: "#09ff00",
  degraded: "#FBBF24",
  outage: "#eb2222",
  checking: "#60A5FA",
  unknown: "#FBBF24",
};

function statusLabel(status: ServiceStatus): string {
  switch (status) {
    case "operational":
      return "Operational";
    case "degraded":
      return "Degraded";
    case "outage":
      return "Outage";
    case "checking":
      return "Checking";
    default:
      return "Unknown";
  }
}

function getGroupStatus(services: Service[]): ServiceStatus {
  if (services.some((service) => service.status === "outage")) return "outage";
  if (services.some((service) => service.status === "degraded")) return "degraded";
  if (services.some((service) => service.status === "checking")) return "checking";

  // Unknown components do not affect the group status if another component
  // has a known status.
  const knownServices = services.filter((service) => service.status !== "unknown");
  if (knownServices.length === 0) return "unknown";

  return "operational";
}

function ServiceRow({ service }: { service: Service }) {
  const name = (
    <div className="flex min-w-0 items-center gap-3">
      <span
        className="h-2.5 w-2.5 shrink-0 rounded-full"
        style={{ backgroundColor: STATUS_COLORS[service.status] }}
      />
      <span className="truncate text-sm font-semibold text-slate-100">
        {service.name}
      </span>
    </div>
  );

  const status = (
    <span
      className="shrink-0 text-xs font-semibold"
      style={{ color: STATUS_COLORS[service.status] }}
    >
      {statusLabel(service.status)}
    </span>
  );

  const className =
    "flex min-h-14 items-center justify-between gap-4 border-b border-[#203448] px-4 py-3 last:border-b-0 sm:px-5";

  if (service.href) {
    return (
      <a
        href={service.href}
        target="_blank"
        rel="noreferrer"
        className={`${className} transition-colors hover:bg-[#172638]`}
      >
        {name}
        <div className="ml-auto flex shrink-0 items-center gap-4">
          {status}
          <ExternalLinkIcon />
        </div>
      </a>
    );
  }

  return (
    <div className={className}>
      {name}
      <div className="ml-auto flex shrink-0 items-center">{status}</div>
    </div>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-300 ${
        open ? "rotate-180" : ""
      }`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-white/35"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 4h6v6" />
      <path d="M20 4 10 14" />
      <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
    </svg>
  );
}

function ServiceGroupCard({
  group,
  results,
}: {
  group: ServiceGroup;
  results: Record<string, CheckResult>;
}) {
  const [open, setOpen] = useState(true);
  const groupStatus = getGroupStatus(group.services);
  const contentId = `status-group-${group.id}`;

  return (
    <section className="overflow-hidden rounded-[22px] border border-[#245064] bg-[#111C2C]">
      <div className="relative flex min-h-[76px] items-center justify-between gap-4 px-5 py-4 sm:px-6">
        {/* Full-row accordion button, matching the mobile footer interaction */}
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls={contentId}
          aria-label={`${group.name} ${open ? "close" : "open"}`}
          className="absolute inset-0 z-0 flex w-full items-center justify-end rounded-lg text-white/50 transition-colors hover:bg-white/[0.03]"
        ></button>

        {/* Heading remains visually above the full-row button */}
        <div className="pointer-events-none relative z-10 flex min-w-0 items-center gap-3">
          <h2 className="text-lg font-bold text-white sm:text-xl">
            {group.name}
          </h2>
          <span className="rounded-md border border-[#315064] px-2 py-0.5 text-xs text-slate-400">
            {group.services.length}
          </span>
        </div>

        <div className="pointer-events-none relative z-10 mr-4 flex shrink-0 items-center gap-3">
          <ChevronIcon open={open} />
          <span
            className="text-right text-xs font-semibold sm:text-sm"
            style={{ color: STATUS_COLORS[groupStatus] }}
          >
            {statusLabel(groupStatus)}
          </span>
        </div>
      </div>

      <div
        id={contentId}
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-[#245064]">
            {group.services.map((service) => (
              <div key={service.id}>
                <ServiceRow service={service} />

                {service.id === "misfitzstatz-api" && (
                  <div className="mx-4 mb-4 mt-2 overflow-hidden rounded-xl border border-[#29465A] bg-[#0D1725] sm:mx-5">
                    <div className="border-b border-[#203448] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                      MisfitzStatz API Features
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                      {apiFeatures.map((feature) => {
                        const result = results[feature.id];
                        const currentFeature = result
                          ? { ...feature, status: result.status }
                          : feature;

                        return (
                          <ServiceRow
                            key={currentFeature.id}
                            service={currentFeature}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

async function checkWebsite(url: string): Promise<CheckResult> {
  try {
    const response = await fetch(url, {
      method: "GET",
      mode: "cors",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    // The response body is not needed for an availability check.
    void response.body?.cancel().catch(() => undefined);

    if (response.ok) {
      return { status: "operational" };
    }

    if (response.status >= 500) {
      return { status: "outage" };
    }

    return { status: "degraded" };
  } catch {
    // Browser fetch cannot distinguish a network failure from a CORS failure.
    return { status: "outage" };
  }
}

export default function StatusPage() {
  const [cooldown, setCooldown] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, CheckResult>>({});

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = window.setTimeout(() => {
      setCooldown((value) => Math.max(0, value - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const groups: ServiceGroup[] = initialGroups.map((group) => ({
    ...group,
    services: group.services.map((service) => {
      const result = results[service.id];
      if (result) return { ...service, status: result.status };
      if (isChecking && websiteTargets.some((target) => target.id === service.id)) {
        return { ...service, status: "checking" };
      }
      return service;
    }),
  }));

  const websiteResults = websiteTargets
    .map((target) => results[target.id]?.status)
    .filter((status): status is CheckResult["status"] => status !== undefined && status !== "unknown");

  const degradedNames = websiteTargets
    .filter((target) => results[target.id]?.status === "degraded")
    .map((target) => target.name);

  const outageNames = websiteTargets
    .filter((target) => results[target.id]?.status === "outage")
    .map((target) => target.name);

  // Unknown is excluded from the website's derived overall status.
  const summaryStatus: ServiceStatus = isChecking
    ? "checking"
    : outageNames.length > 0
      ? "outage"
      : degradedNames.length > 0
        ? "degraded"
        : websiteResults.length > 0
          ? "operational"
          : "unknown";

  const showSummary = true;

  function buildSummary(): string {
    if (isChecking) return "Checking monitored websites...";
    const parts: string[] = [];

    if (outageNames.length) parts.push(`Outage: ${outageNames.join(", ")}`);
    if (degradedNames.length) parts.push(`Degraded: ${degradedNames.join(", ")}`);

    return parts.join(" · ");
  }

  async function handleUpdateClick() {
    if (cooldown > 0 || isChecking) return;

    setCooldown(100);
    setIsChecking(true);

    try {
      const checks = await Promise.all(
        websiteTargets.map(async (target) => ({
          id: target.id,
          result: await checkWebsite(target.url),
        })),
      );

      const nextResults: Record<string, CheckResult> = Object.fromEntries(
        checks.map(({ id, result }) => [id, result]),
      );

      try {
        const apiResponse = await fetch(`${API_URL}/status`, {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(12000),
        });
        const statusEnvelope = await readApiResponse<{
          categories?: Array<{
            id: string;
            components?: Array<{ id: string; status: ServiceStatus }>;
          }>;
        }>(apiResponse);

        if (apiResponse.ok && isApiCode(statusEnvelope, 200) && statusEnvelope.content) {
          const statusMap: Record<string, string> = {
            gameApi: "game-api",
            misfitzApi: "misfitzstatz-api",
            leaderboards: "leaderboards",
            meta: "meta",
            login: "login",
            privacySettings: "privacy-settings",
            creatorTools: "creator-tools",
            reports: "reports",
            verification: "verification",
            streamerTools: "streamer-tools",
            antiheroHelper: "antiherohelper",
            misfitzStatz: "misfitzstatz-bot",
            misfitzStatzCommunityPlus: "community-plus",
          };

          const validStatuses: ServiceStatus[] = ["operational", "degraded", "outage", "unknown"];
          for (const category of statusEnvelope.content.categories ?? []) {
            for (const component of category.components ?? []) {
              const serviceId = statusMap[component.id];
              if (
                serviceId &&
                validStatuses.includes(component.status)
              ) {
                nextResults[serviceId] = {
                  status: component.status as CheckResult["status"],
                };
              }
            }
          }
        }
      } catch (error) {
        console.error("[Status] API status could not be loaded:", error);
      }

      setResults(nextResults);
      setHasChecked(true);
      setLastUpdated(new Date().toLocaleString());
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0B1220] px-5 py-10 text-white sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
          <h1 className="relative z-10 mb-10 whitespace-nowrap text-4xl font-black uppercase items-center tracking-wider leading-tight sm:text-5xl md:text-6xl">
            <span className="text-white">System </span>
            <span className="bg-gradient-to-r from-[#7CFF00] to-[#00D9FF] bg-clip-text text-transparent">STATUS</span>
          </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Service availability for MisfitzStatz, its websites, APIs and
              Discord bots.
            </p>
          </div>

          <button
            type="button"
            onClick={handleUpdateClick}
            disabled={cooldown > 0 || isChecking}
            className="inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#315064] bg-[#142235] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1B3046] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span
              aria-hidden="true"
              className={isChecking ? "animate-spin" : ""}
            >
              ↻
            </span>
            {isChecking
              ? "Checking..."
              : cooldown > 0
                ? `Check again in ${cooldown}s`
                : "Update now"}
          </button>
        </div>

        {showSummary && (
          <section
            className={`mb-8 rounded-2xl border p-5 sm:p-6 ${
              summaryStatus === "degraded"
                ? "border-amber-400/25 bg-amber-400/5"
                : summaryStatus === "outage"
                  ? "border-red-400/25 bg-red-400/5"
                  : summaryStatus === "unknown"
                    ? "border-amber-400/25 bg-amber-400/5"
                    : "border-cyan-400/20 bg-cyan-400/5"
            }`}
          >
            <div className="flex items-start gap-4">
              <span
                className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full"
                style={{ backgroundColor: STATUS_COLORS[summaryStatus] }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="font-bold text-white" aria-live="polite">
                    {isChecking
                      ? "Checking website availability"
                      : summaryStatus === "operational"
                        ? "All monitored websites operational"
                        : summaryStatus === "degraded"
                          ? "Degraded website service detected"
                          : summaryStatus === "outage"
                            ? "Website outage detected"
                            : "Website status not available"}
                  </h2>
                  <span
                    className="text-right text-xs font-bold"
                    style={{ color: STATUS_COLORS[summaryStatus] }}
                  >
                    {statusLabel(summaryStatus)}
                  </span>
                </div>

                {buildSummary() && (
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {buildSummary()}
                  </p>
                )}

                {lastUpdated && (
                  <div className="mt-3 border-t border-[#203448] pt-3 text-xs text-slate-500">
                    Last checked: {lastUpdated}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        <div className="space-y-5">
          {groups.map((group) => (
            <ServiceGroupCard key={group.id} group={group} results={results} />
          ))}
        </div>

      </div>
    </main>
  );
}
