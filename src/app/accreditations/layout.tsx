import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contractor Accreditation & ISO Certification Services",
  description:
    "Explore Riskwood's accreditation services \u2014 CHAS, SafeContractor, Constructionline, ISO 9001, ISO 27001 and more, with expert support from start to finish.",
  alternates: { canonical: "/accreditations" },
};

export default function AccreditationsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
