import type { Metadata } from "next";
import "./globals.css";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import WebMCPProvider from "@/components/WebMCPProvider";
import DevModeTools from "@/components/DevModeTools";
import { AuthProvider } from "@/lib/AuthContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://misfitzstatz.com"),
  title: {
    default: "MisfitzStatz | Misfitz Statistics, Player Stats & Leaderboards",
    template: "%s | MisfitzStatz",
  },
  description:
    "Track Misfitz player progress, compare detailed statistics, explore heroes and relics, and browse community leaderboards on MisfitzStatz.",
  applicationName: "MisfitzStatz",
  openGraph: {
    title: "MisfitzStatz | Misfitz Statistics, Player Stats & Leaderboards",
    description:
      "Track Misfitz player progress, compare detailed statistics, explore heroes and relics, and browse community leaderboards.",
    url: "https://misfitzstatz.com/",
    siteName: "MisfitzStatz",
    images: [{ url: "/front.png", width: 1027, height: 310, alt: "MisfitzStatz" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MisfitzStatz | Misfitz Statistics & Leaderboards",
    description: "Track Misfitz player progress and explore detailed statistics and leaderboards.",
    images: ["/front.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-svh bg-[#0B0F19] text-white">
        <WebMCPProvider />
        <AuthProvider>
          <div className="flex min-h-svh flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <DevModeTools />
        </AuthProvider>
      </body>
    </html>
  );
}
