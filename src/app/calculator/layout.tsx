import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Which Accreditation Does Your Business Need?",
  description:
    "Answer a few quick questions to understand which ISO certifications and contractor accreditations may suit your business. Riskwood will help you review the results.",
  alternates: { canonical: "/calculator" },
};

export default function CalculatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
