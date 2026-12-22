import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "How Riskwood supports UK businesses with ISO certification, contractor accreditations and ongoing compliance.",
  alternates: { canonical: "/company/success-stories" },
};

export default function SuccessStoriesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
