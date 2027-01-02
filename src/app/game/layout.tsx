import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Misfitz Game Guide & Sneak Peeks",
  description:
    "Explore Misfitz characters, game information, abilities, maps, gear, relics and development sneak peeks.",
};

export default function GameLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
