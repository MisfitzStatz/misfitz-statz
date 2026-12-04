import Link from "next/link";
import Image from "next/image";

type FeatureStatus = "available" | "soon" | "unavailable" | "supportOnly";

type Comparison = {
  feature: string;
  description?: string;
  withoutAccount: FeatureStatus;
  account: FeatureStatus;
  bot: FeatureStatus;
};

const comparisons: Comparison[] = [
  {
    feature: "View Player Statistics",
    withoutAccount: "available",
    account: "available",
    bot: "available",
  },
  {
    feature: "Leaderboards",
    withoutAccount: "available",
    account: "available",
    bot: "soon",
  },
  {
    feature: "Account Verification",
    withoutAccount: "unavailable",
    account: "available",
    bot: "available",
  },
  {
    feature: "Privacy Settings",
    withoutAccount: "unavailable",
    account: "available",
    bot: "available",
  },
  {
    feature: "Account Tracking",
    withoutAccount: "unavailable",
    account: "available",
    bot: "soon",
  },
  {
    feature: "Full Account Stats",
    withoutAccount: "unavailable",
    account: "available",
    bot: "unavailable",
  },
  {
    feature: "Bug Reports",
    withoutAccount: "unavailable",
    account: "unavailable",
    bot: "supportOnly",
  },
  {
    feature: "Direct Developer Contact",
    withoutAccount: "unavailable",
    account: "unavailable",
    bot: "supportOnly",
  },
  {
    feature: "Event Hosting Management",
    withoutAccount: "unavailable",
    account: "unavailable",
    bot: "supportOnly",
  },
  {
    feature: "Exclusive Announcements",
    withoutAccount: "unavailable",
    account: "unavailable",
    bot: "supportOnly",
  },
  {
    feature: "New Features in Testing",
    withoutAccount: "unavailable",
    account: "unavailable",
    bot: "supportOnly",
  },
  {
    feature: "Support",
    withoutAccount: "unavailable",
    account: "unavailable",
    bot: "supportOnly",
  },
  {
    feature: "Statistic Graphs",
    withoutAccount: "soon",
    account: "soon",
    bot: "soon",
  },
  {
    feature: "Meta Maker",
    withoutAccount: "soon",
    account: "soon",
    bot: "unavailable",
  },
];

const statusConfig: Record<
  FeatureStatus,
  {
    label: string;
    icon?: string;
    className: string;
  }
> = {
  available: {
    label: "Available",
    icon: "/images/check.png",
    className: "text-[#7CFF00]",
  },
  soon: {
    label: "Coming soon",
    icon: "/goldenGoose.png",
    className: "text-yellow-300",
  },
  unavailable: {
    label: "Not available",
    icon: "/images/cross.png",
    className: "text-white/35",
  },
  supportOnly: {
    label: "Support Server only",
    icon: "/relic_lost.png",
    className: "text-[#00D9FF]",
  },
};

function StatusBadge({ status }: { status: FeatureStatus }) {
const config = statusConfig[status];

return (
<div
  className={`flex items-center justify-center gap-2 text-center text-sm font-medium ${config.className}`}
>
  {config.icon ? (
    <Image
      src={config.icon}
      alt=""
      width={20}
      height={20}
      className={status === "unavailable" ? "opacity-50" : ""}
    />
  ) : (
    <span className="h-2 w-2 rounded-full bg-yellow-300" />
  )}

  <span className="hidden sm:inline">{config.label}</span>
</div>
);
}

function PlatformCard({
  title,
  description,
  accent = false,
  children,
}: {
  title: string;
  description: string;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-3xl border p-8 backdrop-blur-xl ${
        accent
          ? "border-[#7CFF00]/20 bg-[#7CFF00]/5"
          : "border-white/10 bg-white/5"
      }`}
    >
      <h3
        className={`mb-3 text-2xl font-bold ${
          accent ? "text-[#7CFF00]" : ""
        }`}
      >
        {title}
      </h3>
      <p className="mb-6 text-white/65">{description}</p>

      {children}
    </div>
  );
}

export default function DiscordComparePage() {
return (
<main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-white">
  <section className="relative mx-auto max-w-5xl px-6 pt-12 text-center">
    <h2 className="mb-6 text-5xl font-black uppercase md:text-6xl">
      Why you need a
      <span className="block bg-gradient-to-r from-[#7CFF00] to-[#00D9FF] bg-clip-text text-transparent">
        Misfitz Statz Account
      </span>
    </h2>

    <p className="mx-auto max-w-3xl text-lg text-white/70">
      Each part of Misfitz Statz serves a different purpose. Compare
      available features and see what you need to use them.
    </p>
  </section>

  <section className="relative mx-auto max-w-7xl px-6 pt-14">
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-4">
        <h2 className="text-xl font-bold">Feature status</h2>
        <p className="mt-1 text-sm text-white/55">
          Feature availability across the three MisfitzStatz platforms.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            "available",
            "unavailable",
            "soon",
            "supportOnly",
          ] as FeatureStatus[]
        ).map((status) => (
          <div
            key={status}
            className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3"
          >
            <StatusBadge status={status} />
          </div>
        ))}
      </div>
    </div>
  </section>

  <section className="relative mx-auto max-w-7xl px-6 py-16">
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="hidden grid-cols-4 border-b border-white/10 p-6 font-bold md:grid">
        <div>Feature</div>
        <div className="text-center">Without Account</div>
        <div className="text-center">MisfitzStatz Account</div>
        <div className="text-center">Discord Bot / Support Server</div>
      </div>

      {comparisons.map((item) => (
        <div
          key={item.feature}
          className="border-b border-white/5 p-5 last:border-0"
        >
          <div className="mb-4 font-semibold md:hidden">
            {item.feature}
          </div>

          <div className="grid gap-4 md:grid-cols-4 md:items-center">
            <div className="hidden font-medium md:block">
              {item.feature}
            </div>

            <div className="flex items-center justify-between md:justify-center">
              <span className="text-sm text-white/50 md:hidden">
                Without Account
              </span>
              <StatusBadge status={item.withoutAccount} />
            </div>

            <div className="flex items-center justify-between md:justify-center">
              <span className="text-sm text-white/50 md:hidden">
                MisfitzStatz Account
              </span>
              <StatusBadge status={item.account} />
            </div>

            <div className="flex items-center justify-between md:justify-center">
              <span className="text-sm text-white/50 md:hidden">
                Discord Bot / Support Server
              </span>
              <StatusBadge status={item.bot} />
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>

  <section className="relative mx-auto max-w-7xl px-6 pb-20">
    <div className="mb-10 text-center">
      <h2 className="text-4xl font-black uppercase">
        What are you looking for?
      </h2>
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      <PlatformCard
        title="Without Account"
        description="Browse public statistics and explore Misfitz data without creating a MisfitzStatz account."
      >
        <Link
          href="/stats"
          className="inline-flex w-full justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold transition hover:border-[#00D9FF]/50 hover:bg-[#00D9FF]/10"
        >
          Browse Statistics
        </Link>
      </PlatformCard>

      <PlatformCard
        title="MisfitzStatz Account"
        description="Link and manage your player accounts and get access to more features."
        accent
      >
        <Link
          href="/settings"
          className="inline-flex w-full justify-center rounded-2xl border border-[#7CFF00]/30 bg-[#7CFF00]/10 px-6 py-3 font-semibold text-[#7CFF00] transition hover:bg-[#7CFF00]/20"
        >
          Account Settings
        </Link>
      </PlatformCard>

      <PlatformCard
        title="Discord Bot"
        description="Use statistics, account features and tracking directly inside Discord."
      >
        <button
          type="button"
          disabled
          className="inline-flex w-full cursor-not-allowed justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold opacity-50 transition hover:bg-[#7CFF00]/20"
        >
          Currently unavailable
        </button>
      </PlatformCard>
    </div>
  </section>

  <section className="relative mx-auto max-w-5xl px-6 pb-20">
    <div className="rounded-3xl border border-[#00D9FF]/20 bg-[#00D9FF]/5 p-8 backdrop-blur-xl">
      <h2 className="mb-4 text-3xl font-black">
        Choose how you want to use MisfitzStatz
      </h2>

      <p className="max-w-3xl text-white/70">
        Public statistics can be viewed without an account. More detailed stats and MisfitzStatz Badges require an account.
        Installing the Discord Bot will create an account connected to your discord account.
      </p>
    </div>
  </section>
</main>
);
}