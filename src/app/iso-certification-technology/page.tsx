import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO 27001 for Technology Companies | Information Security",
  description:
    "Riskwood helps UK technology companies work towards ISO 27001 and ISO 9001 certification, covering information security, client data and supplier requirements.",
  alternates: { canonical: "/iso-certification-technology" },
  openGraph: {
    title: "ISO 27001 for Technology Companies | Information Security",
    description:
      "ISO 27001 and ISO 9001 support for UK technology companies, covering information security, client data and supplier assurance requirements.",
    url: "https://riskwood.co.uk/iso-certification-technology",
    type: "website",
  },
};

export default function TechnologyIndustryPage() {
  return (
    <ServicePage
      eyebrow="Industry"
      title="ISO 27001 & Certification for Technology Companies"
      intro="Technology businesses handle client data, run critical systems and depend on the trust of the organisations they work with. Riskwood helps UK technology companies put the certification in place that proves their security and quality arrangements are properly managed."
      image="/industry-technology.webp"
      imageAlt="Technology team working with servers in a data centre"
      breadcrumbs={[{ label: "Industries", href: "/industries" }, { label: "Technology" }]}
      sections={[
        {
          heading: "Why technology companies need ISO 27001",
          paragraphs: [
            "ISO 27001 is the international standard for an information security management system. For technology companies it sits at the centre of how security is governed, because almost everything you do depends on protecting systems, data and intellectual property.",
            "Rather than treating security as a one-off technical fix, the standard asks you to manage it as an ongoing part of running the business — with clear responsibilities, defined processes and a way of reviewing whether they still work.",
            "For many technology firms it is also a commercial reality. Clients want assurance before they place sensitive work with a supplier, and a recognised certificate gives them a verifiable answer.",
          ],
        },
        {
          heading: "Protecting client data and systems",
          paragraphs: [
            "Technology companies often hold information on behalf of their clients, from personal details and financial records to source code and configuration data. A security incident can affect both your reputation and your clients' operations.",
            "ISO 27001 helps you identify the information you hold, understand where it lives and set proportionate controls around it. That includes access management, supplier arrangements, incident handling and the day-to-day practices your teams follow.",
          ],
          bullets: [
            "Understanding what information your business holds and where it is stored.",
            "Setting controls for access, suppliers, devices and systems.",
            "Planning how to respond to and learn from security incidents.",
          ],
        },
        {
          heading: "Data protection responsibilities",
          paragraphs: [
            "Technology companies frequently act as data processors for their clients, and sometimes as controllers in their own right. This brings responsibilities under UK data protection law, and clients increasingly expect evidence that these are handled properly.",
            "An ISO 27001 management system complements good data protection practice by giving you a structured way to protect the information you handle. It is not the same as legal compliance, and certification does not by itself confirm that your business meets every legal obligation — that is a matter to take specific advice on.",
            "What we do is help you build the security management arrangements that sit alongside your data protection responsibilities, so the two are not left to chance.",
          ],
        },
        {
          heading: "Supplier requirements from larger clients",
          paragraphs: [
            "Larger clients and public sector buyers are increasingly asking technology suppliers to demonstrate their security controls. Security questionnaires, due diligence checks and contractual requirements are now a routine part of winning and retaining work.",
            "Being able to point to a recognised standard can make those conversations quicker and more credible. It gives a buyer a clear, independently verified picture rather than a set of assurances taken on trust.",
            "Much of this activity is about pre-qualification. The decision on who to appoint is always made by the client, and certification is one factor among several.",
          ],
        },
        {
          heading: "Risk management for information security",
          paragraphs: [
            "A core part of ISO 27001 is risk management. You identify the information security risks your business faces, decide how to treat each one and record the decisions you make. This is not about eliminating every risk — it is about understanding and managing them deliberately.",
            "For technology companies this tends to cover areas such as system availability, third-party dependencies, remote working and the handling of development environments. Working through it properly often surfaces gaps that are worth fixing regardless of certification.",
          ],
        },
        {
          heading: "Service quality and ISO 9001",
          paragraphs: [
            "Alongside information security, many technology companies also look at ISO 9001 for quality management. It is relevant where delivery depends on consistent processes — project work, support, onboarding and service levels.",
            "ISO 9001 and ISO 27001 are separate standards with different purposes, but they share a common structure. Many businesses choose to work towards them together so effort and documentation are not duplicated.",
          ],
        },
        {
          heading: "How Riskwood helps technology businesses",
          paragraphs: [
            "We help you understand which standards are genuinely relevant to your business and what clients are likely to ask for, then support the preparation work involved — from risk assessments and documentation through to getting ready for assessment.",
            "Once you are certified, we can help you keep it that way, with support for internal audits, records and the surveillance visits that come with maintaining a certificate.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Do technology companies need ISO 27001 or ISO 9001?",
          a: "They serve different purposes. ISO 27001 covers information security management and is usually the priority for technology firms handling client data or sensitive systems. ISO 9001 covers quality management and is more relevant where consistent service delivery matters. Some clients ask for both. We can review your situation and advise on what is realistically needed.",
        },
        {
          q: "Will ISO 27001 make my business legally compliant with data protection law?",
          a: "No. ISO 27001 is a security management standard, not a legal compliance certificate. The two overlap, but meeting your data protection obligations under UK law is a separate matter and one to take specific advice on. Our role is to help you build the security management arrangements that support your wider responsibilities.",
        },
        {
          q: "Can Riskwood guarantee my technology company will be certified?",
          a: "No. Certification decisions are made by the independent certification body, not by us. Our role is to help you prepare thoroughly so your assessment has the best possible chance.",
        },
        {
          q: "How do I keep my ISO certification once I have it?",
          a: "Certification needs maintaining through internal audits, records and periodic surveillance visits from the certification body. We offer internal audit and ongoing support services so these requirements are handled without leaving you exposed to a missed deadline.",
        },
      ]}
      related={[
        { label: "ISO 27001 Consultancy", href: "/iso-27001-consultants" },
        { label: "ISO 9001 Consultancy", href: "/iso-9001-consultants" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "ISO Internal Audits", href: "/iso-internal-audits" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "Ongoing Compliance Support", href: "/ongoing-compliance-support" },
        { label: "ISO Certification Calculator", href: "/calculator" },
      ]}
      cta={{
        heading: "Get your technology business ready for ISO 27001",
        text: "Tell us about the systems you run and the clients you serve. We'll help you understand the requirements and the support available.",
      }}
    />
  );
}
