import type { Metadata } from "next";
import DesktopAbout from "./Desktop";
import TabletAbout from "./Tablet";
import MobileAboutPage from "./Mobile";

export const metadata: Metadata = {
  title: "About MisfitzStatz",
  description:
    "Learn what MisfitzStatz is, who operates it, and why the independent statistics platform was created.",
  openGraph: {
    title: "About MisfitzStatz",
    description:
      "An independent statistics platform built around Misfitz and its community.",
    url: "https://misfitzstatz.com/about/",
    siteName: "MisfitzStatz",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Separate layouts for mobile, tablet and desktop. */}
      <div className="block md:hidden">
        <MobileAboutPage />
      </div>
      <div className="hidden md:block xl:hidden">
        <TabletAbout />
      </div>
      <div className="hidden xl:block">
        <DesktopAbout />
      </div>
    </>
  );
}
