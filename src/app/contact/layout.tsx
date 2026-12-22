import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Speak to an ISO & Accreditation Consultant",
  description:
    "Get in touch with Riskwood for ISO certification, contractor accreditation and compliance support. Tell us what your business needs and we'll help you work out the next step.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
