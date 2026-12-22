import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Compliance Gap Analysis UK | ISO & Accreditation Readiness",
  description:
    "A compliance gap analysis shows exactly what you need to do to meet a standard or accreditation. Riskwood reviews your current position and builds a plan.",
  alternates: { canonical: "/compliance-gap-analysis" },
  openGraph: {
    title: "Compliance Gap Analysis UK | ISO & Accreditation Readiness",
    description:
      "Riskwood reviews your current compliance position against an ISO standard or accreditation and builds a clear improvement plan.",
    url: "https://riskwood.co.uk/compliance-gap-analysis",
    type: "website",
  },
};

export default function ComplianceGapAnalysisPage() {
  return (
    <ServicePage
      eyebrow="Readiness"
      title="Compliance Gap Analysis"
      intro="A compliance gap analysis tells you exactly where you stand. We compare what your business does today against the requirements you want to meet, so you know what is already in place and what still needs work."
      image="/svc-gap-analysis.webp"
      imageAlt="Team mapping compliance requirements with notes on a board"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "Compliance Gap Analysis" }]}
      sections={[
        {
          heading: "What is a compliance gap analysis?",
          paragraphs: [
            "A gap analysis is a structured comparison between the way your business currently operates and the requirements of a standard or accreditation. The 'gap' is simply the difference between the two.",
            "It gives you an honest, documented starting point. Instead of guessing how ready you are, you end up with a clear list of what is already satisfied, what is missing and what needs improving.",
          ],
        },
        {
          heading: "Why businesses undertake a gap analysis",
          paragraphs: [
            "Banks, main contractors and public sector buyers increasingly expect suppliers to hold recognised standards, so many businesses set out to achieve one without really knowing how far away they are.",
            "Starting with a gap analysis avoids wasted effort and cost. It shows whether certification is realistic in the near term, where the biggest weaknesses are and which actions will move you forward fastest.",
          ],
          bullets: [
            "To understand how ready you are before committing to certification.",
            "To identify the work required and plan it in a sensible order.",
            "To avoid paying for certification before you are prepared.",
            "To give directors and clients a clear, evidence-based picture.",
          ],
        },
        {
          heading: "How we review your existing procedures",
          paragraphs: [
            "We begin by looking at how your business actually works: how work is taken on, delivered, checked and recorded. That means reviewing the documents you already have and, just as importantly, the practices that happen without being written down.",
            "We compare what we find against each requirement of the standard, recording where you already meet it and where the gaps lie. Nothing is assumed — we base the analysis on evidence.",
          ],
        },
        {
          heading: "Identifying missing documentation",
          paragraphs: [
            "A large part of most gap analyses concerns documentation. We identify which policies, procedures and records are required, which already exist and which are missing or out of date.",
            "Alongside missing documents, we note where existing ones do not match how the business really operates. A document that is not followed is often more of a risk than one that does not exist at all.",
          ],
          bullets: [
            "Documents that need to be created from scratch.",
            "Existing documents that need updating or correcting.",
            "Records that need to be introduced to provide evidence.",
            "Areas where practice and paperwork have drifted apart.",
          ],
        },
        {
          heading: "Developing a compliance improvement plan",
          paragraphs: [
            "The output of a gap analysis is a plan, not just a list of problems. We set out what needs to be done, in a logical sequence, so the work builds towards certification instead of happening piecemeal.",
            "The plan is written in plain language and prioritised, so you can see which actions are essential and which can follow later. It becomes the roadmap for everything that comes next.",
          ],
        },
        {
          heading: "What you receive from a gap analysis",
          paragraphs: [
            "You finish with a document you can act on and share with your team, plus a clear view of the support available if you want help closing the gaps.",
          ],
          bullets: [
            "A written summary of your current position against the standard.",
            "A prioritised list of gaps and required actions.",
            "A practical improvement plan with a sensible order of work.",
            "The option of ongoing support to close the gaps identified.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Does a gap analysis guarantee I will pass certification?",
          a: "No. Only the independent certification body can decide whether your system meets the standard. A gap analysis gives you an accurate picture of your readiness and a plan to improve it, but it cannot guarantee an outcome.",
        },
        {
          q: "How long does a gap analysis take?",
          a: "It varies with the size of your business and the scope of the standard. We agree the approach with you beforehand so you know what to expect.",
        },
        {
          q: "Do you use generic checklists?",
          a: "No. The analysis is carried out around your business and how it actually operates, not filled in against a template.",
        },
        {
          q: "What happens after the gap analysis?",
          a: "You decide how far you want to take things. Many clients ask us to help implement the improvement plan — building documentation, running internal audits and preparing for assessment.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultants", href: "/iso-9001-consultants" },
        { label: "ISO 27001 Consultants", href: "/iso-27001-consultants" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "Internal Audits", href: "/iso-internal-audits" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
      ]}
      cta={{
        heading: "Find out exactly where you stand",
        text: "Book a gap analysis and get a clear, honest view of your readiness — plus a plan for what to do about it.",
      }}
    />
  );
}
