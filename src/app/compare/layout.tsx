import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account Features Comparison",
  description:
    "Compare MisfitzStatz guest, account and Discord bot features, including statistics, leaderboards and verification.",
};

export default function CompareLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
