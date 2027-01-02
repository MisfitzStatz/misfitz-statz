import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Discord Bots & Community Tools",
  description:
    "Explore MisfitzStatz Discord bots, commands, community tools and setup instructions.",
};

export default function DiscordLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
