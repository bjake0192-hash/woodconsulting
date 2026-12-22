import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO 9001 Consultants UK | Certification Support",
  description:
    "Get expert ISO 9001 consultancy and certification support. Riskwood helps UK businesses prepare documentation, improve quality management and achieve certification.",
  alternates: { canonical: "/iso-9001-consultants" },
  openGraph: {
    title: "ISO 9001 Consultants UK | Certification Support",
    description:
      "Expert ISO 9001 consultancy and certification support for UK businesses.",
    url: "https://riskwood.co.uk/iso-9001-consultants",
    type: "website",
  },
};

export default function ISO9001ConsultantsPage() {
  return (
    <ServicePage
      eyebrow="ISO Certification"
      title="ISO 9001 Consultancy"
      intro="ISO 9001 is the internationally recognised standard for quality management. Riskwood helps UK businesses understand the requirements, prepare the right documentation and put a quality management system in place that stands up to certification."
      image="/svc-iso-9001.webp"
      imageAlt="Quality management documentation being reviewed in an office"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "ISO 9001" }]}
      sections={[
        {
          heading: "What is ISO 9001?",
          paragraphs: [
            "ISO 9001 is the world's most widely used quality management standard. It sets out the requirements for a Quality Management System (QMS) — the way a business plans, controls and improves the way it works.",
            "It is a framework rather than a fixed set of rules. It does not tell you exactly how to run your business; instead it asks you to define how you work, follow your own processes and improve them over time.",
          ],
        },
        {
          heading: "What a quality management system means in plain English",
          paragraphs: [
            "A quality management system is simply the way you do things, written down and kept under control. It covers how you take on work, how you deliver it consistently, how you train your team and how you deal with problems when they arise.",
            "When it is done well, a QMS makes a business easier to run and easier to grow. It gives everyone a clear way of working, so the quality of what you deliver does not depend on any single person remembering everything.",
          ],
        },
        {
          heading: "Which businesses benefit from ISO 9001?",
          paragraphs: [
            "ISO 9001 is relevant to organisations of every size, from sole traders and subcontractors to established manufacturers and service providers across the UK.",
          ],
          bullets: [
            "Construction and trade contractors who need to qualify for tenders.",
            "Manufacturers aiming for consistent output and fewer defects.",
            "Professional and technical service businesses selling to larger clients.",
            "Growing SMEs who need repeatable processes as they take on more staff.",
          ],
        },
        {
          heading: "Why customers and suppliers ask for ISO 9001",
          paragraphs: [
            "Large organisations and public sector buyers often use ISO 9001 as a quick way of judging whether a supplier manages quality seriously. Holding the certificate can help you answer pre-qualification questions with confidence.",
            "It is important to be clear: holding ISO 9001 does not automatically win work or guarantee contract awards. It demonstrates that you have a managed approach to quality, which can support your tender applications.",
          ],
        },
        {
          heading: "The ISO 9001 certification process",
          paragraphs: [
            "The route to certification usually follows a recognisable pattern. The exact steps and timings depend on the size of your business and how much of a system is already in place.",
          ],
          bullets: [
            "Initial review of how your business currently operates.",
            "Gap analysis against the ISO 9001 requirements.",
            "Building or updating your quality management system and documentation.",
            "Running internal audits and a management review.",
            "An independent certification body performs a Stage 1 and Stage 2 audit.",
            "Once satisfied, the certification body issues your certificate.",
          ],
        },
        {
          heading: "How Riskwood helps you prepare",
          paragraphs: [
            "Riskwood is an independent consultancy, not a certification body. We work alongside your team to build a system that reflects how you actually operate, then help you get ready for the external audit.",
            "We handle the paperwork, structures and preparation so your time is spent running the business rather than wrestling with compliance documents.",
          ],
        },
        {
          heading: "Documentation requirements",
          paragraphs: [
            "ISO 9001 requires documented information, but it does not demand a shelf full of manuals. We build documentation that is proportionate to your business — enough to control quality, without unnecessary bureaucracy.",
          ],
          bullets: [
            "A quality policy and clear objectives.",
            "Procedures for the activities that affect quality.",
            "Records that show the system is being followed.",
            "A controlled way of managing changes and improvements.",
          ],
        },
        {
          heading: "Internal audits and certification audits",
          paragraphs: [
            "Internal audits are a requirement of ISO 9001 and an important part of keeping your system healthy. We conduct or support internal audits to check that your processes are working and to identify anything to fix before the external assessment.",
            "The certification audit itself is carried out by an independent, accredited certification body. They make the final decision on whether your system meets the standard and whether to issue the certificate.",
          ],
        },
        {
          heading: "Ongoing maintenance",
          paragraphs: [
            "Certification is not a one-off event. Once certified, you will need to maintain the system, keep records up to date and pass regular surveillance audits to retain your certificate.",
            "Our ongoing compliance support and managed accreditation packages are designed to keep everything on track so renewal dates never slip.",
          ],
        },
      ]}
      faqs={[
        {
          q: "How long does ISO 9001 certification take?",
          a: "It depends on the size and complexity of your business and how much of a system already exists. We map out a realistic timeline during the initial gap analysis.",
        },
        {
          q: "Do you guarantee certification?",
          a: "No consultancy can guarantee the outcome of a certification audit — that decision rests with the independent certification body. We focus on thorough preparation and internal audits so you go into the assessment fully ready.",
        },
        {
          q: "Are you a certification body?",
          a: "No. Riskwood is an independent consultancy. We prepare and support you, while an independent accredited body carries out the audit and issues the certificate.",
        },
        {
          q: "Do you use templates?",
          a: "No. Every policy, procedure and management system is built around your operational requirements rather than a generic template.",
        },
      ]}
      related={[
        { label: "ISO 14001 Consultants", href: "/iso-14001-consultants" },
        { label: "ISO 45001 Consultants", href: "/iso-45001-consultants" },
        { label: "Internal Audits", href: "/iso-internal-audits" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
      ]}
      cta={{
        heading: "Ready to start your ISO 9001 journey?",
        text: "Tell us about your business and we'll help you understand the requirements, the process and the support available.",
      }}
    />
  );
}
