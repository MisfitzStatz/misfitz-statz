"use client";

import { useEffect, useState } from "react";

const videos = [
  { id: "is99Y4HDd8A", title: "Creator video 1" },
  { id: "X6ejJ8KacBU", title: "Creator video 2" },
  { id: "4YQ0PNwnCgk", title: "Creator video 3", start: 175 },
];

const history = [
  { date: "APR", title: "The idea", type: "done", body: "After the in-game leaderboards were suddenly removed in PA4 and the community backlash that followed, players still wanted ways to explore their own statistics. The idea for a separate platform began to take shape." },
  { date: "MAY", title: "Conversations begin", type: "done", body: "I started discussing a Game API endpoint with the Misfitz developers. The first goal was player-specific statistics, not a return of in-game leaderboards or match statistics." },
  { date: "JUN", title: "First API version", type: "done", body: "The first public version displayed a limited set of global PA5 statistics. It was an early foundation, with a small data response and a desktop-first website." },
  { date: "JUL", title: "Making it usable", type: "done", body: "The site was reworked for phones and tablets, bugs were fixed, and work began on Discord account tools." },
  { date: "SEP", title: "More data, own domain", type: "done", body: "API response v2 introduced around five times more statistics. The project also moved to misfitzstatz.com." },
  { date: "OCT", title: "A clearer platform", type: "done", body: "The website was redesigned to present more data in clearer categories. Support resources, indexing, and preparation for wider community use also moved forward." },
  { date: "NEXT", title: "More community tools", type: "next", body: "Planned areas include streamer tools, Discord bot improvements, player-focused guides, a skill-tree and balance builder, API v3 discussions, and tournament tools. Priorities may change." },
];

const roadmap = [
  { title: "Account tracking",        body: "Developing better ways to follow player progress and make changes over time easier to understand." },
  { title: "Statistic visualization", body: "Turning more of the available data into clear and useful visualizations instead of relying primarily on numbers and text." },
  { title: "Player guides",           body: "Explain Misfitz systems from the perspective of an established player, with practical context instead of simply repeating patch notes." },
  { title: "Support and languages",   body: "Improve the unofficial support resource and make its information more accessible to players using different languages." },
  { title: "History of Misfitz",      body: "Documenting the development of Misfitz, from its earliest concepts and prototypes to the current game." },
];

export function CreatorVideos({ count = 3 }: { count?: number }) {
  const [selected, setSelected] = useState(videos.slice(0, 3));

  useEffect(() => {
    // Randomize after hydration to avoid a server/client HTML mismatch.
    const shuffled = [...videos];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setSelected(shuffled.slice(0, count));
  }, [count]);

  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {selected.map((video) => (
        <article key={video.id} className="min-w-0">
          <div className="aspect-video overflow-hidden bg-[#111b2b]">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.id}${video.start ? `?start=${video.start}` : ""}`}
              title={video.title}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProjectTimeline() {
  const [selected, setSelected] = useState(0);
  const current = history[selected];

  return (
    <section aria-labelledby="history-heading" className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <h2 id="history-heading" className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">From the first idea to the next version.</h2>
        <p className="mt-4 leading-7 text-white/65">A timeline of what has been built so far and the areas being explored next.</p>
      </div>

      <div className="mt-10">
        <div className="relative">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-[2px] bg-gradient-to-r from-[#7CFF00] via-[#7CFF00] to-[#00D9FF] md:block" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 md:grid-cols-7 md:gap-3">
            {history.map((item, index) => (
              <button
                key={item.date}
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={selected === index}
                className="group relative flex min-w-0 flex-col items-start text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF] md:items-center md:text-center"
              >
                <span className={`relative z-10 mb-3 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#0b1220] transition-colors duration-300 ${selected === index ? "border-white" : item.type === "done" ? "border-[#7CFF00]" : "border-[#00D9FF]"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${selected === index ? "bg-white" : item.type === "done" ? "bg-[#7CFF00]" : "bg-[#00D9FF]"}`} />
                </span>
                <span className={`text-xs font-bold tracking-wider ${item.type === "done" ? "text-[#7CFF00]" : "text-[#00D9FF]"}`}>{item.date}</span>
                <span className={`mt-2 text-sm font-bold leading-5 transition-colors duration-200 ${selected === index ? "text-[#00D9FF]" : "text-white group-hover:text-[#00D9FF]"}`}>{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="mt-7 min-h-28 max-w-3xl bg-[#111b2b] p-5 sm:p-6">
          <p className={`text-xs font-bold tracking-wider ${current.type === "done" ? "text-[#7CFF00]" : "text-[#00D9FF]"}`}>{current.date}</p>
          <h3 className="mt-2 text-lg font-bold text-white">{current.title}</h3>
          <p key={current.date} className="mt-2 leading-7 text-white/75">{current.body}</p>
        </div>
      </div>
    </section>
  );
}

export function Roadmap() {
  return (
    <section aria-labelledby="roadmap-heading" className="py-12 sm:py-16">
      <div className="grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-end">
        <div>
          <h2 id="roadmap-heading" className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">The roadmap</h2>
        </div>
        <p className="max-w-xl leading-7 text-white/65">
          Select a topic to read more. Join the{" "}
          <a
            href="https://discord.gg/bb9bGA9HW4"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#00D9FF] underline decoration-[#00D9FF]/40 underline-offset-4 transition-colors hover:text-white"
          >
            community Discord
          </a>{" "}
          to discuss ideas with other players and follow what may come next.
        </p>
      </div>
      <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {roadmap.map((item) => (
          <details key={item.title} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <span className="font-bold text-white transition-colors duration-200 group-hover:text-[#00D9FF] group-open:text-[#00D9FF]">{item.title}</span>
              <span aria-hidden="true" className="text-xl text-white/45 transition-transform duration-200 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 pr-5 text-sm leading-6 text-white/70">{item.body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}


/** Desktop-only illustrated timeline. Mobile continues using ProjectTimeline above. */
const desktopHistory = [
  {
    date: "APRIL",
    title: "The Idea",
    body: [
      "The in-game statistics available to players were extremely limited, leaving much of the game's performance data hidden.",
      "This sparked discussions within the community and created a growing demand for more detailed player statistics and insights beyond what the game itself provided."
    ]
  },
  {
    date: "MAY",
    title: "Conversations Begin",
    body: [
      "The initial planning phase was not without its challenges. Early ideas and proposals were based on Game APIs from other titles, as we explored what could be achieved with the available data.",
      "These discussions quickly gained momentum, turning the original idea into a concrete project and setting the foundation for MisfitzStatz."
    ]
  },
  {
    date: "JUNE",
    title: "First API Version",
    body: [
      "In less than a month, the first lightweight version of the MisfitzStatz API was ready. It provided access to statistics from Pre-Alpha 5 and made them available to the entire community.",
      "Even in its early form, the API offered players significantly more insight into their performance than the game itself."
    ]
  },
  {
    date: "JULY",
    title: "Mobile Accessibility",
    body: [
      "The website initially launched as a desktop-only experience. For a game designed primarily for mobile devices, this was far from ideal.",
      "We addressed this early on by rebuilding the website to properly support smartphones and tablets, making MisfitzStatz accessible wherever players wanted to use it."
    ]
  },
  {
    date: "AUGUST",
    title: "Planning API v2",
    body: [
      "With the next playtest teased, planning for the second version of the Game API began. The original API had only provided a relatively small set of data, leaving plenty of room for improvement.",
      "The focus shifted towards significantly more detailed statistics, with match-level data becoming one of the key topics for the next development phase."
    ]
  },
  {
    date: "SEPTEMBER",
    title: "A Bigger API, A New Home",
    body: [
      "The second API version introduced approximately five times more statistical data, opening up entirely new possibilities for tracking and analyzing player performance.",
      "At the same time, MisfitzStatz moved from its original pages.dev address to its own permanent domain: misfitzstatz.com."
    ]
  },
  {
    date: "OCTOBER",
    title: "The API v2 Release",
    body: [
      "The new version of the MisfitzStatz API overview was released, bringing the expanded data structure to the website.",
      "Season-based statistics, hero-specific performance data and match statistics became part of the platform, providing a much more complete picture of player activity and performance."
    ]
  },
  {
    date: "NOVEMBER",
    title: "A New Chapter",
    body: [
      "The latest version of MisfitzStatz lays the final foundation for the next stage of the project, opening the platform up to a significantly larger community of players.",
      "Together with MisfitzWiki, we are also working to keep balance changes accurately documented and up to date, helping players stay informed as the game continues to evolve."
    ]
  }
];

export function DesktopProjectTimeline({ tablet = false, mobile = false }: { tablet?: boolean; mobile?: boolean }) {
  return (
    <section aria-labelledby="desktop-history-heading" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="desktop-history-heading" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl text-[#7CFF00]">
          From the first idea to today.
        </h2>
      </div>

      <div className="relative mx-auto w-full max-w-[1264px] px-2 sm:px-4">
        {/* The route passes through each card centre and swings outward between cards. */}
        {(() => {
          // The enlarged cards are centred at 36% / 64% of the timeline width.
          // Their vertical midpoint is the exact y-coordinate of each route anchor.
          const cardHeight = mobile ? 440 : tablet ? 693 : 630;
          const rowGap = mobile ? 56 : tablet ? 88 : 80;
          const rowStep = cardHeight + rowGap;
          const timelineHeight = desktopHistory.length * cardHeight + (desktopHistory.length - 1) * rowGap;
          const routePath = desktopHistory.reduce((path, _item, index) => {
            const x = index % 2 === 0 ? 360 : 640;
            const y = cardHeight / 2 + index * rowStep;
            if (index === 0) return `M ${x} ${y}`;
            const previousX = (index - 1) % 2 === 0 ? 360 : 640;
            const previousY = cardHeight / 2 + (index - 1) * rowStep;
            const outerX = previousX < x ? 0 : 1000;
            const returnX = previousX < x ? 1000 : 0;
            return `${path} C ${outerX} ${previousY + rowStep * 0.34}, ${returnX} ${y - rowStep * 0.34}, ${x} ${y}`;
          }, "");

          return (
            <svg
              aria-hidden="true"
              viewBox={`0 0 1000 ${timelineHeight}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            >
              <path
                d={routePath}
                fill="none"
                stroke="#e0142c"
                strokeWidth="15"
                strokeLinecap="round"
                strokeDasharray="22 38"
                className="opacity-100"
              />
            </svg>
          );
        })()}

        <div className={`relative z-10 flex flex-col ${mobile ? "gap-14" : "gap-20"}`}>
          {desktopHistory.map((item, index) => {
            const left = index % 2 === 0;
            return (
              <div
                key={item.date}
                className={`flex w-full items-center ${mobile ? "min-h-[440px] justify-center" : tablet ? "min-h-[693px]" : "min-h-[630px]"} ${mobile ? "" : left ? "justify-start" : "justify-end"}`}
              >
                <article
                  className="relative shrink-0"
                  style={{
                    width: mobile ? "175%" : tablet ? "100%" : "85.6%",
                    maxWidth: mobile ? "none" : tablet ? "1232px" : "1120px",
                    aspectRatio: "16 / 9",
                    transform: mobile
                      ? "none"
                      : left
                        ? tablet ? "translateX(-10.34%)" : "translateX(-9.4%)"
                        : tablet ? "translateX(10.34%)" : "translateX(9.4%)",
                  }}
                >
                  <img
                    src={`/about/road/${index + 1}.png`}
                    alt=""
                    aria-hidden="true"
                    width={1920}
                    height={1080}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none absolute inset-0 block h-full w-full select-none object-contain"
                  />

                  {/* The text is positioned relative to the complete 16:9 image canvas. */}
                  <div
                    className="absolute flex flex-col overflow-hidden text-[#171717]"
                    style={{
                      left: "24%",
                      top: "29%",
                      width: mobile ? "47%" : "48%",
                      height: tablet ? mobile ? "40.2%" : "46%" : "47%",
                      // Prevent mobile browsers from enlarging tiny text automatically.
                      WebkitTextSizeAdjust: mobile ? "none" : undefined,
                      textSizeAdjust: mobile ? "none" : undefined,
                    }}
                  >
                  <h4
                    className="mt-[0.5%] shrink-0 font-black uppercase"
                    style={{
                      color: "#5dbb05",
                      fontSize: mobile ? "13px" : tablet ? "18px" : "19px",
                      lineHeight: mobile ? 1.1 : tablet ? 1.15 : undefined,
                    }}
                  >
                    {item.date} - {item.title}
                  </h4>

                  <div
                    className="mt-[1%] font-semibold"
                    style={{
                      fontSize: mobile ? "11px" : tablet ? "16px" : "16px",
                      lineHeight: mobile ? 1.2 : tablet ? 1.4 : 1.6,
                    }}
                  >
                    {item.body.map((paragraph, paragraphIndex) => (
                      <p
                        key={paragraphIndex}
                        className={mobile ? "mb-0" : "mb-[0.15em]"}
                        style={{
                          color: "#336c74",
                          WebkitTextFillColor: "#336c74",
                        }}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
