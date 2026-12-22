import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Our UK Compliance Consultants",
  description:
    "Meet Riskwood, a UK consultancy helping businesses achieve and maintain ISO certification and contractor accreditations with practical, hands-on support.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
