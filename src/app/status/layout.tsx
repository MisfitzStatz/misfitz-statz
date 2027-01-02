import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Status",
  description:
    "Check the operational status of MisfitzStatz services, the website and connected game API.",
};

export default function StatusLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
