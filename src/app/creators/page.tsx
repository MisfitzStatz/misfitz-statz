"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { API_URL } from "@/lib/api";
import { authFetch, getCurrentAccount, type Account } from "@/lib/auth";
import { readApiResponse, isApiCode } from "@/lib/apiResponse";

type AccountFlag = { flag: string; reason?: string | null };
type PlayerFlag = { playerId: string | null; flags: string[] };
type Badge = { achievementID: string; achievementname?: string };
type CreatorSettings = {
  accountStanding: {
    suspended: boolean;
    flags: AccountFlag[];
    playerFlags: PlayerFlag[];
  };
  badges: Badge[];
};
type SettingsResponse = { settings?: CreatorSettings };
type Eligibility = "antihero_activity" | "misfitz_content";
type VerificationMethod = "discord_connection" | "channel_bio";

type PageState = "loading" | "logged_out" | "eligible" | "restricted" | "verified" | "error";

const CREATOR_BADGE_ID = "Oc09CC";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <div className="space-y-4 text-sm leading-7 text-zinc-300">{children}</div>
    </section>
  );
}

function StatusPanel({ state, account }: { state: PageState; account: Account | null }) {
  const hasIssue = state === "restricted" || state === "error";
  const borderColor = hasIssue
    ? "rgba(248, 113, 113, 0.7)"
    : state === "eligible" || state === "verified"
      ? "rgba(124, 255, 0, 0.7)"
      : "rgba(251, 191, 36, 0.65)";
  const backgroundColor = hasIssue
    ? "rgba(248, 113, 113, 0.14)"
    : state === "eligible" || state === "verified"
      ? "rgba(124, 255, 0, 0.10)"
      : "rgba(251, 191, 36, 0.14)";

  const status = {
    loading: ["Checking account", "Loading creator access", "Checking your Discord account and current account standing."],
    logged_out: ["Login required", "You are not logged in", "Log in with Discord to request Creator Access or view your creator features."],
    eligible: ["Account Standing", "Your MisfitzStatz account has a good standing", "Your account currently has no flags and meets the account-standing requirement for a Creator application."],
    restricted: ["Account Standing", "Your MisfitzStatz account is restricted", "Creator applications require a clean account. Any suspension, Discord account flag, or linked Misfitz player flag prevents an application."],
    verified: ["Creator Access", "Creator Access is active", "Your Creator Badge is active. Use the shortcuts below to access creator features."],
    error: ["Account Standing", "Account standing could not be loaded", "Creator verification is disabled until your account standing can be checked. Please refresh the page or sign in again."],
  }[state];

  return (
    <section
      className="mb-10 rounded-3xl border p-6 backdrop-blur-xl"
      style={{ borderWidth: "1px", borderColor, backgroundColor }}
    >
      <p className="text-sm font-semibold uppercase tracking-wider text-white/40">{status[0]}</p>
      <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">{status[1]}</h2>
      <p className="mt-3 text-sm leading-6 text-white/70">{status[2]}</p>
    </section>
  );
}

function validateCreatorChannelUrl(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return "Enter a valid channel or profile URL.";
  }

  if (url.protocol !== "https:") return "The channel link must use HTTPS.";

  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  const path = url.pathname.replace(/\/+$/, "");
  const segments = path.split("/").filter(Boolean);
  if (!segments.length) return "Provide a direct link to your channel or profile, not just the platform homepage.";

  if (host === "youtube.com" || host === "m.youtube.com") {
    const isChannel = /^\/@[^/]+$/.test(path) || /^\/(channel|c|user)\/[^/]+$/i.test(path);
    if (!isChannel) return "Use your YouTube channel URL (for example youtube.com/@YourChannel), not a video, Short, or post link.";
    return null;
  }

  if (host === "tiktok.com") {
    if (!/^\/@[A-Za-z0-9._]+$/.test(path)) return "Use your TikTok profile URL (for example tiktok.com/@YourName), not an individual video link.";
    return null;
  }

  if (host === "instagram.com") {
    if (!/^\/[A-Za-z0-9._]+$/.test(path) || ["p", "reel", "reels", "tv", "stories", "explore"].includes(segments[0].toLowerCase())) {
      return "Use your Instagram profile URL (for example instagram.com/YourName), not an individual post, Reel, or Story link.";
    }
    return null;
  }

  return "Only YouTube, TikTok, and Instagram channel/profile links are accepted.";
}

export default function CreatorsPage() {
  const [pageState, setPageState] = useState<PageState>("loading");
  const [account, setAccount] = useState<Account | null>(null);
  const [settings, setSettings] = useState<CreatorSettings | null>(null);
  const [eligibility, setEligibility] = useState<Eligibility | null>(null);
  const [method, setMethod] = useState<VerificationMethod | null>(null);
  const [platformUrl, setPlatformUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");
  const [requestError, setRequestError] = useState("");

  const loadAccount = useCallback(async () => {
    setPageState("loading");
    setRequestError("");
    try {
      const currentAccount = await getCurrentAccount();
      setAccount(currentAccount);
      if (!currentAccount) {
        setSettings(null);
        setPageState("logged_out");
        return;
      }

      const response = await authFetch(`${API_URL}/auth/settings`);
      const result = await readApiResponse<SettingsResponse>(response);
      if (!response.ok || !isApiCode(result, 310) || !result.content?.settings) {
        throw new Error("Account settings could not be loaded.");
      }

      const currentSettings = result.content.settings;
      setSettings(currentSettings);
      const hasAnyDiscordFlag = currentSettings.accountStanding.flags.length > 0;
      const hasAnyPlayerFlag = currentSettings.accountStanding.playerFlags.some((entry) => entry.flags.length > 0);
      const hasCreatorBadge = currentSettings.badges.some((badge) => badge.achievementID === CREATOR_BADGE_ID);

      if (hasCreatorBadge) setPageState("verified");
      else if (currentSettings.accountStanding.suspended || hasAnyDiscordFlag || hasAnyPlayerFlag) setPageState("restricted");
      else setPageState("eligible");
    } catch (error) {
      console.error("CREATOR ACCOUNT STATUS ERROR:", error);
      setSettings(null);
      setPageState("error");
    }
  }, []);

  useEffect(() => {
    void loadAccount();
  }, [loadAccount]);

  const accountIsClean = useMemo(() => {
    if (!settings) return false;
    return !settings.accountStanding.suspended &&
      settings.accountStanding.flags.length === 0 &&
      settings.accountStanding.playerFlags.every((entry) => entry.flags.length === 0);
  }, [settings]);

  async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pageState !== "eligible" || !account || !accountIsClean || !eligibility || !method || submitting) return;

    const urlError = validateCreatorChannelUrl(platformUrl);
    if (urlError) {
      setRequestError(urlError);
      return;
    }
    const parsedUrl = new URL(platformUrl.trim());

    setSubmitting(true);
    setRequestError("");
    setRequestMessage("");
    try {
      const response = await authFetch(`${API_URL}/api/report/creator`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eligibility, method, platformUrl: parsedUrl.toString() }),
      });

      if (!response.ok) {
        if (response.status === 403) throw new Error("Your account is not eligible. Creator requests require an account without any flags.");
        if (response.status === 409) throw new Error("Your account already has Creator Access.");
        if (response.status === 429) throw new Error("Too many requests. Please wait before trying again.");
        throw new Error("Your creator request could not be submitted. Please try again later.");
      }

      setRequestMessage("Your Creator Access request has been submitted for review. Submission does not guarantee acceptance.");
      setPlatformUrl("");
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "Your creator request could not be submitted.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
      <header className="mb-10">
        <h1 className="text-4xl font-black uppercase tracking-[0.04em] sm:text-6xl">Creators</h1>
        <p className="max-w-3xl text-sm leading-7 text-zinc-300">
          Creator verification, access requirements and tools for verified MisfitzStatz creators.
        </p>
      </header>

      <StatusPanel state={pageState} account={account} />

      {pageState === "verified" ? (
        <section className="rounded-3xl border border-[#7CFF00]/30 bg-zinc-900/40 p-6 sm:p-8">
          <h2 className="mt-3 text-2xl font-bold">Your Creator Features</h2>
          <p className="mt-2 text-sm leading-7 text-zinc-300">Your Creator Badge unlocks the creator permissions associated with your account and identifies your verified creator profile.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/streamer" className="rounded-2xl border border-[#7CFF00]/30 bg-[#7CFF00]/10 p-5 transition hover:bg-[#7CFF00]/15">
              <span className="block font-semibold text-white">Stream Tools</span>
              <span className="mt-1 block text-sm text-white/60">Open your creator streaming tools</span>
            </Link>
            <Link href="/settings" className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
              <span className="block font-semibold text-white">Account Settings</span>
              <span className="mt-1 block text-sm text-white/60">Manage your MisfitzStatz account</span>
            </Link>
            <a href="https://discord.gg/bb9bGA9HW4" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
              <span className="block font-semibold text-white">Contact</span>
              <span className="mt-1 block text-sm text-white/60">Contact MisfitzStatz operator on Discord</span>
            </a>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[260px_1fr] lg:gap-20">
          <aside className="relative h-fit self-start lg:sticky lg:top-28">
            <div className="border-l border-zinc-800 pl-4 sm:pl-6">
              <p className="mb-5 text-xs uppercase tracking-[0.25em] text-zinc-500">Contents</p>
              <nav className="flex flex-col gap-3 text-sm text-zinc-300">
                <a href="#benefits" className="transition hover:text-white">1. Creator Benefits</a>
                <a href="#requirements" className="transition hover:text-white">2. Requirements</a>
                <a href="#verification" className="transition hover:text-white">3. Verification</a>
                <a href="#responsibilities" className="transition hover:text-white">4. Rules & Responsibilities</a>
                <a href="#programs" className="transition hover:text-white">5. Separate Programs</a>
              </nav>
            </div>
          </aside>

          <div className="space-y-12 sm:space-y-16">
            <Section id="benefits" title="1. Creator Benefits">
              <ul className="list-disc space-y-2 pl-5">
                <li>Receive the exclusive MisfitzStatz Creator Badge, identifying your verified creator account and distinguishing it from impersonators and fake accounts.</li>
                <li>Unlock creator-only features and streamer tools.</li>
                <li>Receive a higher MisfitzStatz API rate limit.</li>
                <li>Get a closer communication channel with the MisfitzStatz developer through Discord.</li>
              </ul>
              <p>The Creator Badge is an access credential as well as a public verification marker. Creator features are tied to the badge and cannot be used without it.</p>
            </Section>

            <Section id="requirements" title="2. Creator Requirements">
              <p>You must meet <strong className="text-white">at least one</strong> of the following requirements:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Active interaction within the Antihero Studios community.</li>
                <li>Actively creating content related to Misfitz.</li>
              </ul>
              <p>You must also meet the minimum age requirements applicable to both Discord and Misfitz. Your MisfitzStatz account must be active and linked to your Discord account.</p>
            </Section>

            <Section id="verification" title="3. Verification Process">
              <p>Choose one of the following verification methods:</p>
              <div className="space-y-3">
                <div className="rounded-2xl border border-zinc-700 bg-zinc-900/40 p-5">
                  <h3 className="font-semibold text-white">Method A: Discord connection</h3>
                  <p className="mt-2">Connect the platform on which you create Misfitz content to your Discord account and make the connection publicly visible.</p>
                </div>
                <div className="rounded-2xl border border-zinc-700 bg-zinc-900/40 p-5">
                  <h3 className="font-semibold text-white">Method B: Channel bio</h3>
                  <p className="mt-2">Add your Discord username to the bio or description of your content channel.</p>
                </div>
              </div>
              <div
                className="rounded-2xl p-5"
                style={{
                  border: "1px solid rgba(251, 191, 36, 0.35)",
                  backgroundColor: "rgba(251, 191, 36, 0.07)",
                  color: "#fcd34d",
                }}
              >
                <h3 className="font-semibold" style={{ color: "#fbbf24" }}>Recommended verification window</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5" style={{ color: "rgba(253, 230, 138, 0.92)" }}>
                  <li>We recommend keeping the connection or channel bio public and unchanged for at least 48 hours before submitting your request.</li>
                  <li>Changing or removing the information during this period may result in rejection.</li>
                  <li>After the review, you may change or remove it again if you wish.</li>
                </ul>
              </div>
              <p>Screenshots are not accepted. Verification is reviewed using the platform or channel link you submit. The verification method and platform link are sent to the MisfitzStatz review channel together with your Discord User ID. The review message must be deleted after the review and no later than 48 hours after submission.</p>
            </Section>

            <Section id="responsibilities" title="4. Creator Rules & Responsibilities">
              <p>Creators are expected to act as role models in the community. All applicable MisfitzStatz and Antihero Studios Terms of Service, rules and policies apply. Because creators receive additional access and represent the community, violations may be treated more strictly than equivalent conduct by regular users.</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Do not misuse creator or streamer tools to harass others, bypass safeguards, or violate any rule.</li>
                <li>Do not share, transfer, lend or arrange access to your Creator Badge or creator permissions. This includes verifying or using third-party accounts as a way to transfer creator status.</li>
                <li>Do not distribute or publicly share exploits that have not yet been fixed.</li>
                <li>No hate speech, incitement to hatred, threats, harassment, discrimination or other prohibited content, including Volksverhetzung.</li>
                <li>You are responsible for securing your Discord and MisfitzStatz account and all activity performed through them.</li>
                <li>Extended inactivity may result in an individual review and removal of Creator Access.</li>
              </ul>
              <p>Misuse may result in immediate removal of the Creator Badge and a MisfitzStatz ban. Misuse that disrupts Antihero Studios services or violates Antihero Studios Terms of Service 1.4 (Prohibited Conduct) may be reported to Antihero Studios and may lead to separate consequences under its rules.</p>
              <p>Violations on Antihero Studios services may also result in removal of your MisfitzStatz Creator Badge, even if the violation did not directly affect MisfitzStatz.</p>
            </Section>

            <Section id="programs" title="5. Separate Creator Programs">
              <p>MisfitzStatz and the Antihero Studios Creator Program are separate programs with independent application and approval processes.</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Acceptance into the Antihero Studios Creator Program does not grant Creator Access on MisfitzStatz.</li>
                <li>Acceptance as a MisfitzStatz creator does not create an account or grant acceptance into the Antihero Studios Creator Program.</li>
                <li>MisfitzStatz may share relevant creator-rule violations with Antihero Studios. Antihero Studios may independently enforce its own Terms of Service.</li>
              </ul>
            </Section>

            <section className="rounded-3xl border border-zinc-700 bg-zinc-900/40 p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="mt-2 text-2xl font-semibold">Request Creator Access</h2>
                </div>
              </div>

              {pageState === "logged_out" ? (
                <div className="mt-6 rounded-2xl border border-red-400/30 bg-red-500/10 p-5">
                  <h3 className="font-semibold text-red-200">Login required</h3>
                  <p className="mt-2 text-sm text-zinc-300">You need to be logged in to access creator content or request verification.</p>
                </div>
              ) : pageState === "restricted" ? (
                <div className="mt-6 rounded-2xl border border-red-400/30 bg-red-500/10 p-5">
                  <h3 className="font-semibold text-red-200">Creator verification restricted</h3>
                  <p className="mt-2 text-sm text-zinc-300">Your account has one or more flags or is suspended. Creator applications are only available to accounts with no Discord flags and no flags on any linked Misfitz player account.</p>
                  <p className="mt-2 text-xs text-zinc-400">The application form is disabled. Account flags are not disclosed here.</p>
                </div>
              ) : pageState === "error" || pageState === "loading" ? (
                <div className="mt-6 rounded-2xl border border-zinc-700 bg-black/20 p-5 text-sm text-zinc-400">The application form is unavailable until your account status has been confirmed.</div>
              ) : pageState === "eligible" ? (
                <>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">Your account currently has no flags. Choose the requirement you meet, select a verification method and provide a public link to your platform or channel.</p>
                  <form onSubmit={submitRequest} className="mt-6 space-y-5">
                    <div className="space-y-3">
                      <p className="block text-sm font-semibold text-white">1. Which requirement do you meet?</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${eligibility === "antihero_activity" ? "border-[#7CFF00]/70 bg-[#7CFF00]/10" : "border-zinc-700 bg-[#142334] hover:border-zinc-500"}`}>
                          <input type="radio" name="creator-eligibility" value="antihero_activity" checked={eligibility === "antihero_activity"} onChange={() => setEligibility("antihero_activity")} className="h-4 w-4" style={{ accentColor: "#7CFF00" }} />
                          <span className="text-sm font-medium text-white">Active interaction within Antihero Studios</span>
                        </label>
                        <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${eligibility === "misfitz_content" ? "border-[#7CFF00]/70 bg-[#7CFF00]/10" : "border-zinc-700 bg-[#142334] hover:border-zinc-500"}`}>
                          <input type="radio" name="creator-eligibility" value="misfitz_content" checked={eligibility === "misfitz_content"} onChange={() => setEligibility("misfitz_content")} className="h-4 w-4" style={{ accentColor: "#7CFF00" }} />
                          <span className="text-sm font-medium text-white">Actively creating Misfitz content</span>
                        </label>
                      </div>

                      {eligibility && (
                        <div className="rounded-xl p-4" style={{ border: "1px solid rgba(251, 191, 36, 0.30)", backgroundColor: "rgba(251, 191, 36, 0.06)", color: "#fcd34d" }}>
                          <p className="text-sm font-semibold">Requirement reminder</p>
                          <p className="mt-1 text-sm leading-6" style={{ color: "rgba(253, 230, 138, 0.92)" }}>
                            You only need to meet one of these requirements, not both. You selected{" "}
                            <strong>{eligibility === "antihero_activity" ? "Active interaction within Antihero Studios" : "Actively creating Misfitz content"}</strong>.
                            Your application may be rejected if this activity cannot be confirmed during review.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <p className="block text-sm font-semibold text-white">2. Choose your verification method</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${method === "discord_connection" ? "border-[#7CFF00]/70 bg-[#7CFF00]/10" : "border-zinc-700 bg-[#142334] hover:border-zinc-500"}`}>
                          <input type="radio" name="creator-method" value="discord_connection" checked={method === "discord_connection"} onChange={() => setMethod("discord_connection")} className="mt-1 h-4 w-4" style={{ accentColor: "#7CFF00" }} />
                          <span className="text-sm font-medium text-white">Connect your platform to Discord</span>
                        </label>
                        <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${method === "channel_bio" ? "border-[#7CFF00]/70 bg-[#7CFF00]/10" : "border-zinc-700 bg-[#142334] hover:border-zinc-500"}`}>
                          <input type="radio" name="creator-method" value="channel_bio" checked={method === "channel_bio"} onChange={() => setMethod("channel_bio")} className="mt-1 h-4 w-4" style={{ accentColor: "#7CFF00" }} />
                          <span className="text-sm font-medium text-white">Add your Discord username to your channel bio</span>
                        </label>
                      </div>

                      {method === "discord_connection" && (
                        <div className="rounded-xl border border-zinc-700 bg-[#142334]/70 p-4 text-sm leading-6 text-zinc-300">
                          <h3 className="font-semibold text-white">How Discord connection verification works</h3>
                          <ol className="mt-2 list-decimal space-y-2 pl-5">
                            <li>Open your Discord profile and go to <strong className="text-white">Connections</strong>.</li>
                            <li>Connect the platform where you publish your Misfitz content, such as YouTube, TikTok, or Instagram, if that platform is supported by Discord.</li>
                            <li>Enable the option that displays the connected account on your Discord profile. The connection must be publicly visible so reviewers can check it.</li>
                            <li>Copy the direct URL to your platform channel/profile and enter it below. Do not submit a link to an individual video, post, Reel, or Short.</li>
                            <li>We recommend leaving the connection public and unchanged for at least 48 hours before submitting. Changing or removing it during this period may result in rejection. You may change it again after the review.</li>
                          </ol>
                          <div className="mt-4 rounded-xl p-4" style={{ border: "1px solid rgba(251, 191, 36, 0.30)", backgroundColor: "rgba(251, 191, 36, 0.06)", color: "#fcd34d" }}>
                            <p className="font-semibold">48-hour recommendation</p>
                            <p className="mt-1" style={{ color: "rgba(253, 230, 138, 0.92)" }}>
                              This is a recommendation, not a mandatory waiting period. Keep the connection public and unchanged where possible. Changes during the review window may make verification difficult and can result in rejection.
                            </p>
                          </div>
                        </div>
                      )}

                      {method === "channel_bio" && (
                        <div className="rounded-xl border border-zinc-700 bg-[#142334]/70 p-4 text-sm leading-6 text-zinc-300">
                          <h3 className="font-semibold text-white">How channel bio verification works</h3>
                          <ol className="mt-2 list-decimal space-y-2 pl-5">
                            <li>Open the public bio or channel description on the platform where you publish your Misfitz content.</li>
                            <li>Add your exact Discord username to that bio or description so reviewers can match the channel to your Discord account.</li>
                            <li>Make sure the bio is publicly visible without requiring a login or special access.</li>
                            <li>Copy the direct URL to your channel/profile and enter it below. Do not submit a link to an individual video, post, Reel, or Short.</li>
                            <li>We recommend keeping your Discord username visible and unchanged for at least 48 hours before submitting. Removing or changing it during this period may result in rejection. You may remove it after the review.</li>
                          </ol>
                          <div className="mt-4 rounded-xl p-4" style={{ border: "1px solid rgba(251, 191, 36, 0.30)", backgroundColor: "rgba(251, 191, 36, 0.06)", color: "#fcd34d" }}>
                            <p className="font-semibold">48-hour recommendation</p>
                            <p className="mt-1" style={{ color: "rgba(253, 230, 138, 0.92)" }}>
                              This is a recommendation, not a mandatory waiting period. Keep your Discord username visible and unchanged where possible. Changes during the review window may make verification difficult and can result in rejection.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {method && (
                      <div className="space-y-2">
                        <label htmlFor="creator-platform-url" className="block text-sm font-semibold text-white">3. Direct channel or profile URL</label>
                        <p className="text-sm leading-6 text-zinc-400">
                          Enter the direct link to your YouTube channel, TikTok profile, or Instagram profile. The link must open your channel/profile itself, not an individual video, Short, Reel, Story, or post.
                        </p>
                        <input id="creator-platform-url" type="url" inputMode="url" autoComplete="url" required maxLength={500} value={platformUrl} onChange={(event) => setPlatformUrl(event.target.value)} placeholder="https://www.youtube.com/@YourChannel" className="w-full rounded-xl border border-zinc-700 bg-[#142334] px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#7CFF00]" />
                        <p className="text-xs text-zinc-500">Accepted platforms: YouTube, TikTok, and Instagram. Use your channel/profile URL, not a content URL.</p>
                      </div>
                    )}
                    <p className="text-xs leading-6 text-zinc-400">By submitting, you confirm that the information is accurate and that you agree to the Creator Rules above.</p>
                    <p className="text-xs text-zinc-400">Your Discord User ID, verification method and platform URL will be submitted for review.</p>
                    {requestError && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">{requestError}</p>}
                    {requestMessage && <p role="status" className="rounded-xl border border-[#7CFF00]/30 bg-[#7CFF00]/10 p-3 text-sm text-[#caff91]">{requestMessage}</p>}
                    <button type="submit" disabled={submitting || !accountIsClean || !eligibility || !method || !platformUrl.trim()} className="rounded-xl border border-[#7CFF00]/40 bg-[#7CFF00] px-6 py-3 font-bold text-black transition hover:bg-[#9aff33] disabled:cursor-not-allowed disabled:opacity-40">
                      {submitting ? "Submitting request..." : "Apply for Creator Access"}
                    </button>
                  </form>
                </>
              ) : null}
            </section>

            <p className="text-xs leading-6 text-zinc-500">Submitting a request does not guarantee acceptance. MisfitzStatz makes its own Creator Access decisions. Creator access may be reviewed or removed if eligibility, account standing or creator responsibilities are no longer met. See the <Link href="/terms" className="text-[#7CFF00] underline">Terms of Service</Link>.</p>
          </div>
        </div>
      )}
    </main>
  );
}
