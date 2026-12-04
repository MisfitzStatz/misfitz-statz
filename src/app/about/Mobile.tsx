import Image from "next/image";
import { CreatorVideos, DesktopProjectTimeline, Roadmap } from "./AboutInteractive";

function AboutImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative mx-auto aspect-square w-full overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes="200vw" className="object-contain" />
    </div>
  );
}

export default function MobileAboutPage() {
  return (
    <main className="min-h-screen bg-[#0b1220] text-white">
      <div className="mx-auto w-full max-w-xl px-5 pb-20 pt-8">
        <header className="flex flex-col items-center gap-5 py-2 text-center">
          <div>
            <h1 className="text-3xl font-black leading-tight tracking-tight">
              About <span className="bg-gradient-to-r from-[#7CFF00] to-[#00D9FF] bg-clip-text text-transparent">MisfitzStatz</span>
            </h1>
            <p className="mt-4 text-base leading-7 text-white/75">
              An independent statistics platform built around Misfitz and its community.
            </p>
          </div>
          <Image src="/logo.png" alt="MisfitzStatz logo" width={320} height={180} priority className="h-auto max-h-32 w-auto max-w-[75%] object-contain" />
        </header>

        <section aria-labelledby="what-heading" className="py-10">
          <h2 id="what-heading" className="text-2xl font-bold leading-tight text-[#7CFF00]">What is MisfitzStatz</h2>
          <div className="mt-4 space-y-4 text-base leading-7 text-white/75">
            <p>MisfitzStatz is an independent statistics platform built around Misfitz and the people who play it.</p>
            <p>It brings together detailed player statistics, seasonal leaderboards, historical rankings, hero data and other insights that go beyond what the game currently shows. Whether you’re interested in your own progress, comparing your performance with other players, or exploring the numbers behind the current meta, MisfitzStatz gives you a closer look at the game.</p>
            <p>The platform uses data provided through the Misfitz Game API and transforms it into statistics, comparisons and features designed for the community. MisfitzStatz is free to use and contains no advertisements.</p>
          </div>
        </section>

        <section aria-labelledby="operator-heading" className="space-y-5 py-8">
          <h2 id="operator-heading" className="text-2xl font-bold leading-tight text-[#7CFF00]">Behind the Project</h2>
          <blockquote className="space-y-4 border-l-2 border-[#7CFF00]/70 pl-5 text-base leading-7 italic text-white/75">
            <p>I’m Scharky, the developer and operator behind MisfitzStatz. I started the project as a player who wanted to see more of the statistics behind Misfitz. Today, I independently maintain the website, backend, infrastructure and its various features.</p>
            <p>I work directly with the developers of Misfitz and have exclusive access to the Game API. This allows me to build features around data that isn’t necessarily visible in the game itself. Community feedback plays an important role in deciding what gets improved and what might be worth building next. Suggestions, bug reports and requests for additional statistics are always welcome. MisfitzStatz is a personal project, but it is built for an entire community.</p>
          </blockquote>
        </section>

        <section aria-labelledby="idea-heading" className="space-y-5 py-8">
          <h2 id="idea-heading" className="text-2xl font-bold leading-tight text-[#7CFF00]">Where It All Started</h2>
          <div className="space-y-4 text-base leading-7 text-white/75">
            <p>When in-game leaderboards were removed in Pre-Alpha 4, many players were disappointed. There was no longer an easy way to compare achievements and performance with the rest of the community.</p>
            <p>During Pre-Alpha 5, daily Discord posts started highlighting the top players in the relic leaderboard. It was a useful way to keep track of the competition, but it was limited to a small selection of players and offered little room to explore individual statistics.</p>
            <p>That sparked an idea: why not build a platform where players could explore their own statistics and compete with each other?</p>
            <p>The first version of MisfitzStatz was built around that idea. It started with a limited set of global statistics and gradually grew as more data became available through the Game API.</p>
          </div>
          <AboutImage src="/about/WhenStats.png" alt="The original idea behind MisfitzStatz" className="max-w-[17rem]" />
        </section>

        <section aria-labelledby="account-heading" className="space-y-8 py-8">
          <h3 id="account-heading" className="text-center text-2xl font-bold leading-tight text-[#7CFF00]">
            Why Create a MisfitzStatz Account?
          </h3>

          <article>
            <h4 className="text-lg font-bold leading-tight text-[#7CFF00]">Privacy</h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-white/75">
              <li>Verify your playerID</li>
              <li>Change visibility</li>
              <li>Appear anonymous</li>
            </ul>
          </article>

          <article>
            <h4 className="text-lg font-bold leading-tight text-[#7CFF00]">Features</h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-white/75">
              <li>Earn badges</li>
              <li>More stats</li>
              <li>Privacy settings</li>
              <li>Track your progress</li>
              <li>Early access to new features</li>
            </ul>
          </article>

          <article>
            <h4 className="text-lg font-bold leading-tight text-[#7CFF00]">More Stats</h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-white/75">
              <li>Seasonal Hero stats</li>
              <li>Seasonal Match stats</li>
              <li>Seasonal Relic stats</li>
              <li>Seasonal Gears stats</li>
            </ul>
            <p className="mt-4 text-sm italic leading-6 text-white/65">
              Better UI on bigger screens.
            </p>
          </article>
        </section>

        <section aria-label="More about MisfitzStatz" className="space-y-8 py-8">
          <article>
            <h3 className="text-2xl font-bold leading-tight text-[#7CFF00]">Why “Statz” instead of “Stats”?</h3>
            <p className="mt-3 text-base leading-7 text-white/75">The name MisfitzStatz is a little play on words. It combines the name of the game with the subject of the platform, while giving it an identity of its own.</p>
          </article>
          <article>
            <h3 className="text-2xl font-bold leading-tight text-[#7CFF00]">The meta is calculated, not guessed</h3>
            <p className="mt-3 text-base leading-7 text-white/75">The MisfitzStatz meta overview is calculated from available player data. It includes information such as popular heroes, average K/D and extraction rates.</p>
            <p className="mt-3 text-base leading-7 text-white/75">The sample is based on accounts that have been searched on MisfitzStatz, so it should not be treated as a complete representation of the entire player base.</p>
          </article>
          <article>
            <h3 className="text-2xl font-bold leading-tight text-[#7CFF00]">Not just in-game numbers</h3>
            <p className="mt-3 text-base leading-7 text-white/75">MisfitzStatz uses exclusive Game API data to provide statistics and breakdowns beyond the standard in-game player profile, including seasonal and hero-specific information.</p>
          </article>
        </section>

        <section aria-labelledby="audience-heading" className="py-8">
          <h2 id="audience-heading" className="text-2xl font-bold leading-tight text-[#7CFF00]">For players, curious analysts, and creators.</h2>
          <div className="mt-4 space-y-4 text-base leading-7 text-white/75">
            <p><strong className="text-white">Players</strong> can explore statistics beyond those shown in the in-game profile, including additional statistics available through the Game API.</p>
            <p><strong className="text-white">Competitive players</strong> can use leaderboards to compare records outside the game itself.</p>
            <p><strong className="text-white">Creators</strong> can use stats and rankings to add context to videos, streams, challenges, and community playtests.</p>
          </div>
          <CreatorVideos count={2} />
        </section>

        <DesktopProjectTimeline mobile />
        <Roadmap />
      </div>
    </main>
  );
}
