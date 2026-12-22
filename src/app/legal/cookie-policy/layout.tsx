import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How the Riskwood website uses cookies and how you can manage them.",
  alternates: { canonical: "/legal/cookie-policy" },
  robots: { index: false, follow: true },
};

export default function CookiePolicyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
