import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Compliance Documentation UK | Policies & Procedures",
  description:
    "Bespoke compliance documentation for UK businesses. Riskwood writes the policies, procedures and management system documents you need for ISO and accreditation.",
  alternates: { canonical: "/compliance-documentation" },
  openGraph: {
    title: "Compliance Documentation UK | Policies & Procedures",
    description:
      "Riskwood writes bespoke policies, procedures and management system documentation for UK businesses working towards ISO and accreditation.",
    url: "https://riskwood.co.uk/compliance-documentation",
    type: "website",
  },
};

export default function ComplianceDocumentationPage() {
  return (
    <ServicePage
      eyebrow="Documentation"
      title="Compliance Documentation"
      intro="Standards and accreditations are built on documentation that reflects how your business really works. Riskwood writes that documentation for you — bespoke to your operation, not pulled off a shelf."
      image="/svc-documentation.webp"
      imageAlt="Reviewing compliance documentation in an office"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "Compliance Documentation" }]}
      sections={[
        {
          heading: "What we mean by compliance documentation",
          paragraphs: [
            "Compliance documentation is the written framework that a standard or accreditation is measured against. It is the policies that set out your commitments, the procedures that describe how you deliver them and the records that show it is happening.",
            "We author this material around your business: the services you provide, the risks you face and the way your team actually works. The result is documentation your people can follow and an auditor can accept.",
          ],
        },
        {
          heading: "Bespoke documents, not generic templates",
          paragraphs: [
            "There are plenty of off-the-shelf template packs available, but a generic document that does not match your operation causes problems. It describes work you do not do, it is ignored by staff and it quickly falls apart at assessment.",
            "Every document we provide is written specifically for you. We interview your team, understand your processes and then draft documents in your language, so they fit the business rather than the business having to fit them.",
          ],
          bullets: [
            "Written around your actual processes and responsibilities.",
            "Reflecting the standards and schemes that apply to you.",
            "Practical enough to be used day to day, not just filed away.",
            "Controlled so revisions are tracked and current versions are clear.",
          ],
        },
        {
          heading: "Policies",
          paragraphs: [
            "Policies are the statements that set out what your business commits to and the principles your team works to. We draft the policies your chosen standard or accreditation requires, framed around the realities of your organisation.",
          ],
          bullets: [
            "Quality, environmental, information security and health and safety policies.",
            "Supporting policies for the areas your scheme covers.",
            "Clear objectives that sit alongside each policy.",
          ],
        },
        {
          heading: "Procedures",
          paragraphs: [
            "Procedures turn policies into steps. They describe how a task is carried out, who is responsible and what records should result. We write procedures that are detailed enough to be effective without becoming so long that nobody reads them.",
          ],
          bullets: [
            "Core operating procedures for the activities that affect compliance.",
            "Document and record control procedures.",
            "Procedures for handling non-conformities and corrective actions.",
          ],
        },
        {
          heading: "Risk assessments",
          paragraphs: [
            "Many standards expect risk to be identified and managed. We help you build risk assessments that reflect your real exposures — whether that is operational, environmental, information security or health and safety risk.",
            "We keep them practical and proportionate, so they are treated as a working tool rather than a box to be ticked once and forgotten.",
          ],
        },
        {
          heading: "Management systems",
          paragraphs: [
            "Policies and procedures only work when they fit together into a single system. We design the overall structure — how the documents relate, how they are controlled and how they feed into planning, review and improvement.",
            "That structure is what an external assessor examines, and getting it right early saves considerable time later.",
          ],
        },
        {
          heading: "Audit records",
          paragraphs: [
            "A management system has to be able to show its work. We put in place the record templates and formats that capture internal audits, corrective actions, management reviews and other evidence an assessor will look for.",
            "Good templates make record-keeping quick and consistent, and they make the system far easier to demonstrate when the assessment comes.",
          ],
        },
        {
          heading: "Other business compliance documents",
          paragraphs: [
            "Beyond the core management system, businesses often need other documents to satisfy clients, schemes or regulators. We can author these as part of the same service, so everything works together.",
          ],
          bullets: [
            "Method statements and supporting operational documents.",
            "Supplier and subcontractor documentation.",
            "Evidence packs prepared for tender or pre-qualification requirements.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Do you use ready-made templates?",
          a: "No. Every policy, procedure and record we provide is written around your business. Template packs tend to describe processes a client does not have, which causes problems at assessment.",
        },
        {
          q: "Who writes the documents?",
          a: "Our consultants draft them, working with your team to understand how the business operates. You review and approve the wording before it is adopted.",
        },
        {
          q: "Can you update documentation we already have?",
          a: "Yes. If you already hold documents, we can review and revise them so they meet the requirements and match how you work now, rather than starting from scratch.",
        },
        {
          q: "Will the documentation fit our existing systems?",
          a: "That is the point of writing it bespoke. We build the documentation around the tools and processes you already use wherever possible, so it is adopted rather than fought.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultants", href: "/iso-9001-consultants" },
        { label: "ISO 14001 Consultants", href: "/iso-14001-consultants" },
        { label: "ISO 27001 Consultants", href: "/iso-27001-consultants" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "All Services", href: "/accreditations" },
      ]}
      cta={{
        heading: "Documentation built around your business",
        text: "Tell us which standard or accreditation you are working towards and we'll explain how bespoke documentation supports it.",
      }}
    />
  );
}
