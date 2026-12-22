import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO 27001 Consultants UK | Information Security Support",
  description:
    "Get help preparing for ISO 27001 certification. Riskwood supports businesses with information security management systems and certification preparation.",
  alternates: { canonical: "/iso-27001-consultants" },
  openGraph: {
    title: "ISO 27001 Consultants UK | Information Security Support",
    description:
      "Support preparing for ISO 27001 certification, from information security management systems to certification preparation.",
    url: "https://riskwood.co.uk/iso-27001-consultants",
    type: "website",
  },
};

export default function ISO27001ConsultantsPage() {
  return (
    <ServicePage
      eyebrow="ISO Certification"
      title="ISO 27001 Consultancy"
      intro="ISO 27001 is the international standard for information security management. Riskwood helps UK businesses build an information security management system, manage their risks and prepare for the independent certification audit."
      image="/svc-iso-27001.webp"
      imageAlt="Secure data centre server racks"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "ISO 27001" }]}
      sections={[
        {
          heading: "What is ISO 27001?",
          paragraphs: [
            "ISO 27001 is the internationally recognised standard for information security management. It sets out how an organisation should protect the confidentiality, integrity and availability of the information it holds.",
            "It is a management standard rather than a technical checklist. It asks you to understand your information security risks and to put in place the governance, processes and controls needed to manage them.",
          ],
        },
        {
          heading: "What an information security management system is",
          paragraphs: [
            "An Information Security Management System (ISMS) is the organised framework through which a business manages information security. It covers people, processes and technology, and the way they all work together to protect information.",
            "A good ISMS is built around the risks you actually face. It draws together existing security measures, identifies the gaps and creates a consistent, evidence-based approach that can be maintained over time.",
          ],
        },
        {
          heading: "Protecting your business information",
          paragraphs: [
            "Information runs through almost every part of a modern business, from client records and financial data to intellectual property and supplier details. ISO 27001 helps you decide what needs protecting and how.",
          ],
          bullets: [
            "Identifying the information your business holds and where it lives.",
            "Understanding who should have access to that information and how it is controlled.",
            "Protecting information across systems, devices, premises and people.",
            "Planning for disruption so critical information remains available.",
          ],
        },
        {
          heading: "Managing security risks",
          paragraphs: [
            "ISO 27001 is risk-driven. We help you identify the threats and vulnerabilities that matter to your organisation, assess their potential impact and choose proportionate controls to address them.",
            "The aim is not to eliminate every risk, which is rarely realistic, but to make informed decisions about which risks to treat and how, so your security posture is deliberate rather than accidental.",
          ],
        },
        {
          heading: "Policies and procedures",
          paragraphs: [
            "Clear policies and procedures turn good intentions into consistent practice. We help you write arrangements that people can follow in practice, covering both day-to-day security and the situations that need special care.",
          ],
          bullets: [
            "An information security policy aligned with how the business operates.",
            "Access control, acceptable use and remote working arrangements.",
            "Handling of information throughout its lifecycle, including disposal.",
            "Supplier and third-party security expectations.",
          ],
        },
        {
          heading: "Staff responsibilities and awareness",
          paragraphs: [
            "People are central to information security. ISO 27001 expects staff to understand their responsibilities and to be aware of the risks and the arrangements that apply to their role.",
            "We help you define security responsibilities across the organisation and put in place awareness and training arrangements that make security part of everyday working rather than an afterthought.",
          ],
        },
        {
          heading: "Documentation and records",
          paragraphs: [
            "ISO 27001 requires documented information, but the volume should fit your organisation. We build documentation that is genuinely useful and proportionate, providing evidence of your system without creating unnecessary burden.",
          ],
          bullets: [
            "A defined scope for the ISMS and the context it operates in.",
            "Risk assessments and treatment plans that record your decisions.",
            "A Statement of Applicability explaining the controls you have chosen.",
            "Records that show the system is being operated and reviewed.",
          ],
        },
        {
          heading: "Risk assessments",
          paragraphs: [
            "A structured risk assessment is the foundation of an ISO 27001 system. We help you establish a repeatable method for identifying risks, evaluating them and deciding how to treat them, and for reviewing them as your business changes.",
            "This gives you a defensible, consistent basis for your controls and a clear record of the decisions behind them.",
          ],
        },
        {
          heading: "Internal audits and certification preparation",
          paragraphs: [
            "Internal audits check that your ISMS is working as intended and highlight anything to fix before the external assessment. We carry out or support these audits and help you close out findings.",
            "The certification audit is performed by an independent, accredited certification body. They make the final decision on whether your ISMS meets the standard and whether to issue the certificate.",
          ],
        },
        {
          heading: "Who ISO 27001 is relevant to",
          paragraphs: [
            "Information security matters to any organisation that holds valuable or sensitive information. ISO 27001 is particularly relevant to:",
          ],
          bullets: [
            "Technology companies developing products and handling client data.",
            "IT providers and managed service businesses operating client systems.",
            "Professional services firms holding confidential client information.",
            "Organisations of any type handling sensitive or regulated information.",
          ],
        },
        {
          heading: "Ongoing compliance",
          paragraphs: [
            "Information security is not a one-time project. To keep your certificate you will need to maintain the ISMS, keep risk assessments current and pass regular surveillance audits.",
            "Our ongoing compliance support and managed accreditation packages help keep your system effective and your renewal dates managed, so security stays a living part of the business.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Is ISO 27001 only relevant to IT companies?",
          a: "No. Any organisation that holds information worth protecting can benefit, including professional services firms and businesses handling sensitive data in many sectors.",
        },
        {
          q: "Do you guarantee certification?",
          a: "No consultancy can guarantee the certification outcome. That decision is made by the independent, accredited certification body. We focus on thorough preparation and internal audits so you are ready for assessment.",
        },
        {
          q: "Does ISO 27001 require specific security technology?",
          a: "No. It is a management standard and does not mandate particular products. It asks you to choose controls that address your own risks, which may be a mix of technical and non-technical measures.",
        },
        {
          q: "Can ISO 27001 be combined with other ISO standards?",
          a: "Yes. It shares a common structure with standards such as ISO 9001, ISO 14001 and ISO 45001, so it is often practical to build an integrated management system.",
        },
        {
          q: "Will certification stop us being breached?",
          a: "No standard can guarantee that. ISO 27001 helps you manage risk in an organised, consistent way, but security is an ongoing process rather than a guaranteed outcome.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultants", href: "/iso-9001-consultants" },
        { label: "ISO 45001 Consultants", href: "/iso-45001-consultants" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "ISO Internal Audits", href: "/iso-internal-audits" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
      ]}
      cta={{
        heading: "Ready to take control of your information security?",
        text: "Speak to Riskwood about your current arrangements and how an ISO 27001 system could work for your organisation.",
      }}
    />
  );
}
