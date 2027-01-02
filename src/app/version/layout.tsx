import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Version Information",
  description:
    "Read version and release information for MisfitzStatz, the Misfitz game and Antihero Studios references.",
};

export default function VersionLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
