
"use client";

import { useState } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

function PolicySection({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <div className="space-y-4 text-sm leading-7 text-zinc-300">
        {children}
      </div>
    </section>
  );
}

function CopyUsername({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title="Copy username"
      aria-label={`Copy ${value}`}
      className="ml-2 inline-flex items-center justify-center rounded p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-[#7CFF00]"
    >
      {copied ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12 4 4L19 6" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
      )}
    </button>
  );
}

export default function AntiheroHelperPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-16">

      {/* Header */}
      <header className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">
          AntiheroHelper
        </h1>

        <p className="text-sm text-zinc-500">
          Last updated: 22 November 2026
        </p>

        <p className="mt-6 max-w-3xl text-zinc-300">
          Privacy information, data processing and operator
          details for the private Antihero Studios moderation bot.
        </p>
      </header>

      {/* Operator Information */}
      <div className="mb-12 rounded-xl border border-zinc-700 bg-zinc-900/40 p-8">
        <h2 className="mb-6 text-3xl font-bold">
          Operator Information
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <p className="text-sm text-zinc-400">Project</p>
            <p className="font-medium text-[#7CFF00]">
              AntiheroHelper
            </p>
          </div>

          <div>
            <p className="text-sm text-zinc-400">Operator</p>
            <p className="font-medium text-[#7CFF00]">
              Scharky the Shark
            </p>
          </div>

          <div>
            <p className="text-sm text-zinc-400">Country</p>
            <p className="font-medium text-[#7CFF00]">
              Germany
            </p>
          </div>

          <div>
            <p className="text-sm text-zinc-400">Public Source Code</p>
            <a
              href="https://github.com/scharky-the-shark/antihero_helper"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#7CFF00] hover:underline"
            >
              github.com/scharky-the-shark/antihero_helper
            </a>
          </div>

          <div>
            <p className="text-sm text-zinc-400">Discord</p>
            <a
              href="https://discord.com/users/1280882903567568922"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#7CFF00] hover:underline"
            >
              @scharky_the_shark_official
            </a>
          </div>

          <div>
            <p className="text-sm text-zinc-400">Privacy Contact</p>
            <a
              href="mailto:scharky@misfitzstatz.com"
              className="font-medium text-[#7CFF00] hover:underline"
            >
              scharky@misfitzstatz.com
            </a>
          </div>

        </div>
      </div>


{/* Official Discord Identities */}
<section className="mb-14">

  <h2 className="mb-6 text-2xl font-bold">
    Official Discord Identities
  </h2>

  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

    {/* Operator Bio */}
    <div id="operator-bio" className="scroll-mt-24">
      <h3 className="mb-4 text-xl font-semibold">
        Operator Bio
      </h3>

      <img
        src="/antihero/operator-bio.webp"
        alt="Official Discord operator profile"
        className="h-auto w-full rounded-lg object-contain"
      />

      <div className="mt-3 flex items-center">
        <span className="text-sm font-medium text-[#7CFF00]">
          @scharky_the_shark_official
        </span>

        <CopyUsername value="scharky_the_shark_official" />
      </div>
    </div>

    {/* Bot Bio */}
    <div id="bot-bio" className="scroll-mt-24">
      <h3 className="mb-4 text-xl font-semibold">
        Bot Bio
      </h3>

      <img
        src="/antihero/bot-bio.webp"
        alt="Official AntiheroHelper Discord bot profile"
        className="h-auto w-full rounded-lg object-contain"
      />

      <div className="mt-3 flex items-center">
        <span className="text-sm font-medium text-[#7CFF00]">
          Antihero Helper#7717
        </span>

        <CopyUsername value="Antihero Helper#7717" />
      </div>
    </div>

  </div>
</section>


      {/* Privacy Policy */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[260px_1fr] lg:gap-20">

        {/* Contents */}
        <aside className="relative h-fit self-start lg:sticky lg:top-28">
          <div className="border-l border-zinc-800 pl-4 sm:pl-6">

            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-zinc-500 sm:mb-8">
              Contents
            </p>

            <nav className="flex flex-col gap-3 text-sm">
              <a href="#about" className="hover:text-white">
                1. About
              </a>
              <a href="#communication" className="hover:text-white">
                2. Communication
              </a>
              <a href="#logging" className="hover:text-white">
                3. Message Logging
              </a>
              <a href="#moderation" className="hover:text-white">
                4. Moderation Records
              </a>
              <a href="#access" className="hover:text-white">
                5. Data Access
              </a>
              <a href="#misfitz" className="hover:text-white">
                6. MisfitzStatz Separation
              </a>
              <a href="#retention" className="hover:text-white">
                7. Data Retention
              </a>
              <a href="#source" className="hover:text-white">
                8. Source Code
              </a>
              <a href="#rights" className="hover:text-white">
                9. Data Requests
              </a>
            </nav>

          </div>
        </aside>

        {/* Privacy Content */}
        <div className="space-y-12 sm:space-y-16">

          <PolicySection id="about" title="1. About AntiheroHelper">
            <p>
              AntiheroHelper is a private moderation bot developed
              and operated exclusively for the Antihero Studios
              Discord server.
            </p>

            <p>
              The bot is not publicly available for installation
              or use in other Discord servers. Its commands and
              interactive functionality are restricted to the
              Antihero Studios server.
            </p>

            <p>
              AntiheroHelper is independently operated by
              Scharky the Shark.
            </p>
          </PolicySection>

          <PolicySection id="communication" title="2. Communication with Users">
            <p>
              AntiheroHelper only contacts users through Discord
              Direct Messages in the following circumstances:
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                When a moderation action has been taken against
                the respective user.
              </li>
              <li>
                When a user joins the Antihero Studios Discord
                server and receives the server welcome message.
              </li>
            </ul>

            <p>
              AntiheroHelper does not send advertisements,
              promotional messages, unsolicited announcements
              or unrelated messages.
            </p>

            <p>
              Direct Messages are a one-way communication channel.
              Messages sent directly to the bot by users are not
              monitored, read or processed.
            </p>

            <p>
              Sending a DM to AntiheroHelper does not create a
              support request or initiate an interaction.
            </p>

            <p>
              Commands and interactive functionality are only
              available within the Antihero Studios Discord server.
            </p>
          </PolicySection>

          <PolicySection id="logging" title="3. Message Logging">
            <p>
              For moderation and server security purposes,
              AntiheroHelper logs messages posted in public text
              channels on the Antihero Studios Discord server.
              Ticket channels are excluded from this general
              message logging.
            </p>

            <p>The temporary message archive can contain:</p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Message author's Discord User ID</li>
              <li>Message date and time</li>
              <li>Message content</li>
              <li>Links and Discord CDN attachment links</li>
              <li>GIFs and other message attachments</li>
              <li>Information about message edits and deletions</li>
            </ul>

            <p>
              Temporary message logs are stored on an AWS server
              in Frankfurt, Germany.
            </p>

            <p>
              The archive contains a maximum of 5,000 messages
              across the server and is limited to 14 days.
              Older messages are automatically overwritten.
              If the 5,000-message limit is reached earlier,
              older entries may be overwritten before the
              14-day period expires.
            </p>
          </PolicySection>

          <PolicySection id="moderation" title="4. Moderation Records">
            <p>
              When a message violates server rules, the affected
              Discord User ID and the corresponding message are
              stored as a moderation record in Discord.
            </p>

            <p>
              These records are separate from the temporary
              AWS message archive and are not subject to its
              automatic 14-day retention period.
            </p>

            <p>Automated moderation entries may contain:</p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Affected Discord user</li>
              <li>Channel in which the incident occurred</li>
              <li>Triggered moderation rule</li>
              <li>Reason for the moderation action</li>
              <li>Action taken, such as message deletion or timeout</li>
              <li>Relevant message content</li>
              <li>Date and time of the action</li>
            </ul>

            <p>
              These moderation entries are visible to Discord
              server moderators who have the relevant Discord
              permissions.
            </p>
          </PolicySection>

          <PolicySection id="access" title="5. Access to Logs and Data Disclosure">
            <p>
              Access to the underlying message archive, database
              and AWS infrastructure is restricted exclusively
              to the operator, Scharky the Shark.
            </p>

            <p>
              Neither Antihero Studios nor its moderators have
              direct access to the internal logging infrastructure,
              AWS server or complete stored message archives.
            </p>

            <p>
              Discord server moderators and authorized Antihero
              Studios representatives may request specific message
              archives from the operator when necessary for
              moderation or support purposes.
            </p>

            <p>
              Every request is reviewed individually.
              Information is not automatically handed over.
              Only information necessary for the stated purpose
              is processed and, where appropriate, shared.
            </p>

            <p>
              Relevant moderation information may be exchanged
              between the operator and Discord server moderators
              when necessary. This does not grant general access
              to internal logs or the underlying database.
            </p>
          </PolicySection>

          <PolicySection id="misfitz" title="6. Separation from MisfitzStatz">
            <p>
              AntiheroHelper and MisfitzStatz are separate
              projects. Their databases, stored records and
              internal logging data are kept completely separate.
            </p>

            <p>
              AntiheroHelper does not transfer its message
              archives or moderation records to MisfitzStatz.
              MisfitzStatz does not receive access to
              AntiheroHelper's internal logs.
            </p>

            <p>
              The only integration between the projects is
              the <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-200">/stats</code> command.
            </p>

            <p>
              When requested by a user, this command retrieves
              the relevant player statistics from MisfitzStatz
              and returns the response in Discord.
            </p>

            <p>
              This integration does not provide MisfitzStatz
              with access to AntiheroHelper's message archives
              or moderation records.
            </p>
          </PolicySection>

          <PolicySection id="retention" title="7. Data Retention and Deletion">
            <h3 className="text-lg font-semibold">
              7a. Temporary Message Logs
            </h3>

            <p>
              Ordinary messages in the temporary archive are
              automatically overwritten after a maximum of
              14 days, or earlier when the 5,000-message limit
              is reached.
            </p>

            <h3 className="text-lg font-semibold">
              7b. Moderation Records
            </h3>

            <p>
              Messages associated with server rule violations
              are stored separately in Discord and are not
              automatically deleted after 14 days.
            </p>

            <h3 className="text-lg font-semibold">
              7c. Personal Information in Messages
            </h3>

            <p>
              If a logged message contains personal information
              such as a telephone number, home address or similar
              sensitive details, the affected person can contact
              the operator and request a review.
            </p>

            <p>
              Contacting the operator through the Discord account
              concerned is recommended to help identify the
              relevant information and process the request
              more efficiently.
            </p>

            <p>
              Only the operator has access to the underlying
              database and can review the stored archive.
            </p>
          </PolicySection>

          <PolicySection id="source" title="8. Public Source Code">
            <p>
              AntiheroHelper itself is private and is not
              available for public installation or use.
            </p>

            <p>
              Source code from previous updates is publicly
              available on GitHub:
            </p>

            <p>
              <a
                href="https://github.com/scharky-the-shark/antihero_helper"
                target="_blank"
                rel="noreferrer"
                className="text-[#7CFF00] underline"
              >
                github.com/scharky-the-shark/antihero_helper
              </a>
            </p>

            <p>
              Everyone is permitted to use the publicly available
              code for their own projects.
            </p>

            <p>
              The public repository is intentionally kept behind
              the version currently running in production.
              This is done to reduce the risk of known
              vulnerabilities being directly exploited.
            </p>

            <p>
              The public code may therefore be outdated and
              does not necessarily reflect the current
              production implementation.
            </p>

            <p>
              The code is provided without any guarantee of
              accuracy, completeness, security, error-free
              operation or suitability for a particular purpose.
              Anyone using it is responsible for reviewing,
              adapting and securing their own implementation.
            </p>
          </PolicySection>

          <PolicySection id="rights" title="9. Data Requests and Contact">
            <p>
              Questions about AntiheroHelper's data processing
              or requests concerning stored information can
              be directed to the operator.
            </p>

            <p>
              Where possible, contact the operator through
              the Discord account concerned to help verify
              the request and locate the relevant information.
            </p>

            <p>
              Privacy Contact:{" "}
              <a
                href="mailto:scharky@misfitzstatz.com?subject=AntiheroHelper%20Privacy%20Request"
                className="text-[#7CFF00] underline"
              >
                scharky@misfitzstatz.com
              </a>
            </p>
          </PolicySection>

        </div>
      </div>
    </main>
  );
}
