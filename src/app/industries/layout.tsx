import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries We Support",
  description:
    "Riskwood supports construction, electrical, manufacturing, facilities management, logistics and technology businesses with the accreditations they need.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
