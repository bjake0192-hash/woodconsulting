import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Riskwood Consulting Ltd collects, uses and protects your personal information under UK GDPR.",
  alternates: { canonical: "/legal/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
