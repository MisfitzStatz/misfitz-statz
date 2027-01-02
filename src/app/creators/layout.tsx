import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creator Program",
  description:
    "Learn about the MisfitzStatz Creator Program, eligibility, verification and creator access.",
};

export default function CreatorsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
