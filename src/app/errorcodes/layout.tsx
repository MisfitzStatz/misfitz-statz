import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "API & Application Error Codes",
  description:
    "Reference guide to MisfitzStatz API and application response codes, errors and status meanings.",
};

export default function ErrorCodesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
