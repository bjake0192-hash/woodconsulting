import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cyber Essentials Certification Support UK",
  description:
    "Riskwood helps UK businesses prepare for Cyber Essentials certification, implement the required controls and protect against common cyber threats.",
  alternates: { canonical: "/solutions/cyber-essentials" },
};

export default function CyberEssentialsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
