
"use client";

import { useState } from "react";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterGroup = {
  id: string;
  title: string;
  href: string;
  links: FooterLink[];
};

const footerGroups: FooterGroup[] = [
  {
    id: "more",
    title: "More",
    href: "/",
    links: [
      { label: "AntiheroHelper", href: "/antiherohelper" },
      {
        label: "MisfitzWiki",
        href: "https://misfitz.fandom.com/wiki/Misfitz_Wiki",
        external: true,
      },
      {
        label: "Misfitz Support",
        href: "https://support.misfitzstatz.com/",
        external: true,
      },
      {
        label: "Onlyfitz",
        href: "https://onlyfitz.misfitzstatz.com/",
        external: true,
      },
    ],
  },
  {
    id: "game",
    title: "Game",
    href: "/game",
    links: [
      { label: "Meta", href: "/meta" },
      { label: "Balance Changes", href: "/game/balance-changes" },
      { label: "Sneak Peeks", href: "/game/sneak-peeks" },
      { label: "History", href: "/game/history" },
    ],
  },
  {
    id: "stats",
    title: "Stats",
    href: "/stats",
    links: [
      { label: "Leaderboards", href: "/leaderboards" },
      { label: "Discord Bot", href: "/discord" },
      {
        label: "Support Server",
        href: "https://discord.gg/bb9bGA9HW4",
        external: true,
      },
      { label: "For Creators", href: "/creators" },
    ],
  },
  {
    id: "about",
    title: "About",
    href: "/about",
    links: [
      { label: "Legal", href: "/legal" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Status", href: "/status" },
    ],
  },
];

const linkClass =
  "leading-tight transition-colors duration-200 hover:text-[#7CFF00]";

export default function Footer() {
  const [openGroups, setOpenGroups] = useState<string[]>(["about"]);

  const toggleGroup = (id: string) => {
    setOpenGroups((current) =>
      current.includes(id)
        ? current.filter((group) => group !== id)
        : [...current, id]
    );
  };

  const renderLink = (link: FooterLink) => (
    <a
      key={link.label}
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      className={linkClass}
    >
      {link.label}
    </a>
  );

  return (
    <footer className="border-t border-white/10 bg-black/20 backdrop-blur-xl">

      {/* ================= Desktop ================= */}

      <div className="hidden lg:block w-full px-8 py-7 xl:px-12">

        <div className="grid grid-cols-[minmax(220px,0.9fr)_minmax(0,2.6fr)] gap-8 xl:gap-12">

          {/* Branding */}

          <div className="pt-0.5">
            <p className="text-base font-bold text-[#7CFF00]">
              MISFITZ STATZ
            </p>

            <p className="mt-2 text-xs text-white/40">
              Independent community project
            </p>
          </div>

          {/* Navigation */}

          <div className="grid grid-cols-4 gap-4 xl:gap-6">

            {footerGroups.map((group) => (
              <div key={group.id}>

                <a
                  href={group.href}
                  className="mb-3 inline-block text-sm font-bold text-[#7CFF00] transition-colors hover:text-white"
                >
                  {group.title}
                </a>

                <div className="flex flex-col items-start gap-1.5 text-xs text-white/55">
                  {group.links.map((link) => renderLink(link))}
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* ================= Mobile / Tablet ================= */}
      <div className="lg:hidden sm:px">

        <div className="divide-y divide-white/10">

          {footerGroups.map((group) => {
            const isOpen = openGroups.includes(group.id);

            return (
              <div key={group.id}>

                <div className="relative flex items-center justify-between py-2">

                  {/* Full-row accordion button */}

                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isOpen}
                    aria-controls={`footer-group-${group.id}`}
                    aria-label={`${group.title} ${
                      isOpen ? "close" : "open"
                    }`}
                    className="absolute inset-0 z-0 flex w-full items-center justify-end rounded-lg text-white/50 transition-colors hover:bg-white/[0.03]"
                  >
                    <svg
                      className={`mr-2 h-4 w-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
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
                  </button>

                  {/* Heading link */}

                  <a
                    href={group.href}
                    className="relative z-10 ml-4 py-1 pr-4 text-sm font-semibold text-white transition-colors hover:text-[#7CFF00]"
                  >
                    {group.title}
                  </a>

                </div>

                {/* Accordion content */}

                <div
                  id={`footer-group-${group.id}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-2 pb-4 pl-3 text-xs text-white/55">
                      {group.links.map((link) => renderLink(link))}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>

    </footer>
  );
}
