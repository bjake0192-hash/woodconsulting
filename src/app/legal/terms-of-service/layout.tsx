import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing use of the Riskwood website and services.",
  alternates: { canonical: "/legal/terms-of-service" },
  robots: { index: false, follow: true },
};

export default function TermsOfServiceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
