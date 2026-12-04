import Image from "next/image";
import { CreatorVideos, DesktopProjectTimeline, Roadmap } from "./AboutInteractive";



function AboutImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative aspect-square w-full max-w-[34rem] overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 44vw"
        className="object-contain"
      />
    </div>
  );
}

export default function DesktopAboutPage() {
  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-12">
        <header className="grid items-center gap-8 py-2 sm:gap-12 md:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              About <span className="bg-gradient-to-r from-[#7CFF00] to-[#00D9FF] bg-clip-text text-transparent">MisfitzStatz</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              An independent statistics platform built around Misfitz and its community.
            </p>
          </div>
          <div className="flex min-h-44 items-center justify-center md:min-h-64">
            <Image
              src="/logo.png"
              alt="MisfitzStatz logo"
              width={420}
              height={240}
              priority
              sizes="(max-width: 768px) 80vw, 38vw"
              className="h-auto max-h-44 w-auto max-w-full object-contain md:max-h-64"
            />
          </div>
        </header>

<section aria-labelledby="what-heading" className="max-w-4xl py-14 sm:py-20">
          <div>
            <h2 id="what-heading" className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">What is MisfitzStatz</h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-white/75">
              <p>MisfitzStatz is an independent statistics platform built around Misfitz and the people who play it.</p>
              <p>It brings together detailed player statistics, seasonal leaderboards, historical rankings, hero data and other insights that go beyond what the game currently shows. Whether you’re interested in your own progress, comparing your performance with other players, or exploring the numbers behind the current meta, MisfitzStatz gives you a closer look at the game.</p>
              <p>The platform uses data provided through the Misfitz Game API and transforms it into statistics, comparisons and features designed for the community. MisfitzStatz is free to use and contains no advertisements.</p>
            </div>
          </div>
        </section>

<section aria-labelledby="operator-heading" className="grid items-center gap-8 py-10 sm:py-16 md:grid-cols-2 md:gap-14 lg:gap-20">
  <div className="md:order-2">
    <h2 id="operator-heading" className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">
      Behind the Project
    </h2>

    <div className="mt-5 space-y-4 text-base leading-7 text-white/75">
      <blockquote className="border-l-2 border-[#7CFF00]/70 pl-5 italic text-white/75">
        <p>
          I’m Scharky, the developer and operator behind MisfitzStatz. I started the project as a player who wanted to see more of the statistics behind Misfitz. Today, I independently maintain the website, backend, infrastructure and its various features.
        </p>
        <p className="mt-4">
          I work directly with the developers of Misfitz and have exclusive access to the Game API. This allows me to build features around data that isn’t necessarily visible in the game itself. Community feedback plays an important role in deciding what gets improved and what might be worth building next. Suggestions, bug reports and requests for additional statistics are always welcome. MisfitzStatz is a personal project, but it is built for an entire community.
        </p>
      </blockquote>
    </div>
  </div>

  <div className="flex justify-center md:order-1">
    <Image
      src="/about/pfp.png"
      alt="Scharky, operator of MisfitzStatz"
      width={420}
      height={420}
      className="w-full max-w-[280px] sm:max-w-[320px] aspect-square object-contain"
    />
  </div>
</section>

<section aria-labelledby="idea-heading" className="grid items-center gap-8 py-10 sm:py-16 md:grid-cols-2 md:gap-14 lg:gap-20">
          <div>
            <h2 id="idea-heading" className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">Where It All Started</h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-white/75">
              <p>When in-game leaderboards were removed in Pre-Alpha 4, many players were disappointed. There was no longer an easy way to compare achievements and performance with the rest of the community.</p>
              <p>During Pre-Alpha 5, daily Discord posts started highlighting the top players in the relic leaderboard. It was a useful way to keep track of the competition, but it was limited to a small selection of players and offered little room to explore individual statistics.</p>
              <p>That sparked an idea: why not build a platform where players could explore their own statistics and compete with each other?</p>
              <p>The first version of MisfitzStatz was built around that idea. It started with a limited set of global statistics and gradually grew as more data became available through the Game API.</p>
            </div>
          </div>
          <AboutImage src="/about/WhenStats.png" alt="The original idea behind MisfitzStatz" className="max-w-[34rem]" />
        </section>


<section aria-labelledby="account-heading" className="py-2">
  <h2
    id="account-heading"
    className="text-center text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl"
  >
    Why Create a MisfitzStatz Account?
  </h2>

  <div
    className="relative mx-auto -mt-8 w-full max-w-6xl"
    style={{ aspectRatio: "16 / 9", minHeight: "540px" }}
  >
    <img
      src="/about/account-reason.png"
      alt="Three cards showing the reasons to create a MisfitzStatz account: Privacy, Features and More Stats"
      width={1920}
      height={1080}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      draggable={false}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "contain",
      }}
    />

    <div
      className="absolute z-10 text-[#808080]"
      style={{
        left: "19%",
        top: "42%",
        width: "25%",
        color: "#30302d",
        transform: "rotate(-23deg)",
        fontSize: "clamp(18px, 1vw, 16px)",
        fontWeight: 700,
        lineHeight: 1.55,
      }}
    >
      <ul className="list-disc space-y-2 pl-5">
        <li>Verify your playerID</li>
        <li>Change visibility</li>
        <li>Appear anonymous</li>
      </ul>
    </div>

    <div
      className="absolute z-10 text-[#808080]"
      style={{
        left: "40%",
        top: "39%",
        width: "22%",
        color: "#30302d",
        fontSize: "clamp(18px, 1vw, 16px)",
        fontWeight: 700,
        lineHeight: 1.55,
      }}
    >
      <ul className="list-disc space-y-2 pl-5">
        <li>Earn badges</li>
        <li>More stats</li>
        <li>Privacy settings</li>
        <li>Track your progress</li>
        <li>Early access to <br></br>new features</li>
      </ul>
    </div>

    <div
      className="absolute z-10 text-[#808080]"
      style={{
        left: "65%",
        top: "45%",
        width: "25%",
        color: "#30302d",
        transform: "rotate(14deg)",
        fontSize: "clamp(18px, 1vw, 16px)",
        fontWeight: 700,
        lineHeight: 1.5,
      }}
    >
      <ul className="list-disc space-y-2 pl-5">
        <li>Seasonal Hero stats</li>
        <li>Seasonal Match stats</li>
        <li>Seasonal Relic stats</li>
        <li>Seasonal Gears stats</li>
      </ul>
    </div>
  </div>
</section>

<section aria-label="More about MisfitzStatz" className="space-y-16 py-16 sm:space-y-10 sm:py-10">
  <article
    style={{ marginLeft: "0%", width: "100%" }}
  >
    <h2 className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">
      Why “Statz” instead of “Stats”?
    </h2>
    <p className="mt-4 text-base leading-7 text-white/75">
      The name MisfitzStatz is a little play on words. It combines the name of <br></br>the game with the subject of the platform, while giving it an identity of its own.
    </p>
  </article>

  <article
    style={{ marginLeft: "16%", width: "84%" }}
  >
    <h2 className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">
      The meta is calculated, not guessed
    </h2>
    <p className="mt-4 text-base leading-7 text-white/75">
      The MisfitzStatz meta overview is calculated from available player data.<br></br> It includes information such as popular heroes, average K/D and extraction rates.
    </p>
    <p className="mt-4 text-base leading-7 text-white/75">
      The sample is based on accounts that have been searched on MisfitzStatz,<br></br> so it should not be treated as a complete representation of the entire player base.
    </p>
  </article>

  <article
    style={{ marginLeft: "32%", width: "68%" }}
  >
    <h2 className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">
      Not just in-game numbers
    </h2>
    <p className="mt-4 text-base leading-7 text-white/75">
      MisfitzStatz uses exclusive Game API data to provide statistics and breakdowns beyond<br></br> the standard in-game player profile, including seasonal and hero-specific information.
    </p>
  </article>
</section>

<section aria-labelledby="audience-heading" className="py-14 sm:py-20">
          <div className="grid items-start gap-8 md:grid-cols-2 md:gap-14">
            <div>
              <h2 id="audience-heading" className="text-2xl font-bold leading-tight text-[#7CFF00] sm:text-3xl">For players, curious analysts, and creators.</h2>
            </div>
            <div className="space-y-4 leading-7 text-white/75">
              <p><strong className="text-white">Players</strong> can explore statistics beyond those shown in the in-game profile, including additional statistics available through the Game API.</p>
              <p><strong className="text-white">Competitive players</strong> can use leaderboards to compare records outside the game itself.</p>
              <p><strong className="text-white">Creators</strong> can use stats and rankings to add context to videos, streams, challenges, and community playtests.</p>
            </div>
          </div>

          <CreatorVideos />
        </section>

<DesktopProjectTimeline />

        <Roadmap />
      </div>
    </div>
  );
}
