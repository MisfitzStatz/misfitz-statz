import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AntiheroHelper Discord Bot",
  description:
    "Discover AntiheroHelper, the Discord community moderation and support bot operated by MisfitzStatz.",
};

export default function AntiheroHelperLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
