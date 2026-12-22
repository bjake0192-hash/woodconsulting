import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources & Insights",
  description:
    "Guides and advice on ISO certification, contractor accreditations and UK compliance from the Riskwood team.",
  alternates: { canonical: "/news" },
};

export default function NewsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
