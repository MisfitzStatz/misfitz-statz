"use client";

import { useState } from "react";

const snippets = {
  colors: `/* Main backgrounds */
#0b1220  /* page background */
#08111f  /* alternate page background */
#111b2b  /* card / panel background */

/* Brand */
#7cff00  /* lime / primary accent */
#00d9ff  /* cyan / secondary accent */

/* Common text */
text-white
text-white/90
text-white/75
text-white/50
text-white/35

/* Semantic accents */
text-red-400       /* errors / destructive */
text-amber-400     /* warnings */
text-cyan-300      /* notes / information */
text-lime-400      /* success / positive */`,
  typography: `/* Page / section headings */
text-4xl font-bold
text-2xl font-bold
text-xl font-bold

/* Body */
text-base leading-7 text-white/75
text-sm text-white/50
text-xs text-white/40

/* IDs / technical values */
font-mono text-sm text-white/45

/* Brand gradient */
bg-gradient-to-r from-[#7cff00] to-[#00d9ff] bg-clip-text text-transparent`,
  spacing: `/* Common spacing */
gap-2   /* tight */
gap-3
gap-4   /* standard */
gap-6   /* roomy */

mt-2 / mt-3 / mt-4 / mt-5
p-3 / p-4 / p-5 / p-6
px-5 py-4
py-10 sm:py-16  /* section spacing */`,
  boxes: `/* Standard stats panel */
<div className="rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 px-6 py-5">
  Content
</div>

/* Compact panel */
<div className="rounded-xl border border-white/10 bg-white/5 p-4">
  Content
</div>

/* Interactive panel */
<div className="rounded-xl border border-cyan-300/25 bg-[#111b2b] p-5 transition-colors hover:border-cyan-300/50">
  Content
</div>`,
  responsive: `/* Stack on mobile, columns from md */
grid grid-cols-1 md:grid-cols-2 gap-6

/* 1 / 2 / 3 columns */
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5

/* Stack then horizontal */
flex flex-col md:flex-row gap-6

/* Responsive type */
text-xl sm:text-2xl lg:text-3xl

/* Hide below 1190px (existing global utility) */
hide-under-1050`,
  elements: `/* Input */
h-14 w-full rounded-2xl border border-white/10 bg-white/5 px-5
text-base text-white outline-none placeholder:text-white/35
focus:border-[#00d9ff]/60 focus:bg-white/10

/* Select */
rounded-xl border border-white/10 bg-slate-900 px-4 py-3
text-white outline-none focus:border-lime-400

/* Button */
rounded-xl border border-[#00d9ff]/30 bg-[#00d9ff]/10
px-4 py-2 text-sm font-semibold text-white
transition hover:border-[#00d9ff] hover:bg-[#00d9ff]/20

/* Achievement badge */
rounded-full px-3 py-1 text-xs font-medium`,
  error: `<p className="text-sm text-red-400">Something went wrong.</p>`,
  warning: `<div className="rounded-xl border border-amber-400/25 bg-amber-400/5 p-4 text-amber-300">
  Warning message
</div>`,
  note: `<div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
  <h3 className="text-lg font-bold text-cyan-300">Note</h3>
  <p className="mt-2 text-sm leading-6 text-white/70">Additional information.</p>
</div>`,
  success: `<p className="text-sm text-lime-400">Changes saved successfully.</p>`,
};

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy to clipboard"
      title="Copy"
      className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:border-cyan-300/40 hover:text-white"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function CopyBlock({ title, code }: { title: string; code: string }) {
  return (
    <section className="flex items-center justify-between gap-3 rounded-xl border border-cyan-300/15 bg-[#111b2b]/80 p-4 sm:p-5">
      <h3 className="font-semibold text-white/90">{title}</h3>
      <CopyButton value={code} />
    </section>
  );
}

function Swatch({ name, value, use }: { name: string; value: string; use: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3">
      <div className="h-10 w-10 shrink-0 rounded-lg border border-white/15" style={{ background: value }} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-white">{name}</p>
        <p className="text-xs text-white/40">{use}</p>
      </div>
      <CopyButton value={value} />
    </div>
  );
}

export default function UIDebugPage() {
  return (
    <main className="min-h-screen bg-[#0b1220] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="mb-8">
          <h2 className="mb-3 text-xl font-bold text-[#7cff00]">Colors</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <Swatch name="Page background" value="#0B1220" use="Main site background" />
            <Swatch name="Alternate background" value="#08111F" use="Some standalone pages" />
            <Swatch name="Panel background" value="#111B2B" use="Stats panels and cards" />
            <Swatch name="Lime" value="#7CFF00" use="Primary accent, positive states" />
            <Swatch name="Cyan" value="#00D9FF" use="Secondary accent, focus and information" />
            <Swatch name="Cyan border" value="rgba(103,232,249,.25)" use="Panel borders: cyan-300/25" />
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Swatch name="Error" value="#F87171" use="Tailwind red-400" />
            <Swatch name="Warning" value="#FBBF24" use="Tailwind amber-400" />
            <Swatch name="Information / note" value="#67E8F9" use="Tailwind cyan-300" />
            <Swatch name="Success" value="#7CFF00" use="Brand lime / lime-400 alternative" />
          </div>
        </section>

        <section className="mb-8 grid gap-3 lg:grid-cols-2">
          <CopyBlock title="Color classes" code={snippets.colors} />
          <CopyBlock title="Typography" code={snippets.typography} />
          <CopyBlock title="Spacing" code={snippets.spacing} />
          <CopyBlock title="Boxes / panels" code={snippets.boxes} />
          <CopyBlock title="Responsive layouts" code={snippets.responsive} />
          <CopyBlock title="Inputs / buttons / badges" code={snippets.elements} />
          <CopyBlock title="Error" code={snippets.error} />
          <CopyBlock title="Warning" code={snippets.warning} />
          <CopyBlock title="Note / information" code={snippets.note} />
          <CopyBlock title="Success" code={snippets.success} />
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-bold text-[#7cff00]">Live UI</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/25 bg-[#111b2b]/95 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Player overview</p>
              <div className="mt-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xl font-bold">TEST123abc</p>
                  <p className="mt-1 font-mono text-xs text-white/45">ABC123defg</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#7cff00]">2,363</p>
                  <p className="text-xs text-white/45">Relics extracted</p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="rounded-xl border border-red-400/25 bg-red-400/5 p-3 text-sm text-red-300">Error: Could not load player data.</div>
              <div className="rounded-xl border border-amber-400/25 bg-amber-400/5 p-3 text-sm text-amber-200">Warning: Some statistics may be unavailable.</div>
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-sm text-cyan-200">Note: Player IDs can be copied from the in-game settings.</div>
              <div className="rounded-xl border border-lime-400/20 bg-lime-400/5 p-3 text-sm text-lime-300">Success: Profile link copied.</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
