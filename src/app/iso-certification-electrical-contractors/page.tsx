import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO Certification for Electrical Contractors | Accreditations",
  description:
    "Riskwood helps UK electrical contractors achieve ISO certification and contractor accreditations such as CHAS and SafeContractor. Speak to us about your requirements.",
  alternates: { canonical: "/iso-certification-electrical-contractors" },
  openGraph: {
    title: "ISO Certification for Electrical Contractors | Accreditations",
    description:
      "ISO certification and contractor accreditation support for UK electrical contractors, including CHAS, SafeContractor and ISO 45001.",
    url: "https://riskwood.co.uk/iso-certification-electrical-contractors",
    type: "website",
  },
};

export default function ElectricalContractorsIndustryPage() {
  return (
    <ServicePage
      eyebrow="Industry"
      title="ISO Certification & Accreditation for Electrical Contractors"
      intro="Electrical contractors are regularly asked to evidence their competence and safety arrangements before they can work on commercial and industrial sites. Riskwood helps UK electrical contractors put the certification and accreditation in place that clients and main contractors expect."
      image="/industry-electrical.webp"
      imageAlt="Electrician working on electrical installations"
      breadcrumbs={[{ label: "Industries", href: "/industries" }, { label: "Electrical Contractors" }]}
      sections={[
        {
          heading: "Why electrical contractors are asked to evidence competence and safety",
          paragraphs: [
            "Electrical work carries inherent risks, and the consequences of poor practice can be serious. For that reason, clients and main contractors want more than a verbal assurance that a contractor is safe and competent — they want evidence they can verify.",
            "This is especially true for commercial and industrial projects, where electrical systems are often safety-critical and where work regularly takes place near live systems, at height or alongside other trades.",
            "Contractor accreditations and ISO certification are two of the most common ways to provide that evidence. They show a buyer that an independent organisation has assessed how your business manages safety, quality and compliance.",
          ],
        },
        {
          heading: "Contractor accreditations for electrical contractors",
          paragraphs: [
            "Contractor accreditation schemes gather and verify the core information a buyer needs about a supplier — health and safety arrangements, insurance, financial standing and legal status. They are widely used across UK construction as a way to pre-qualify companies quickly and consistently.",
            "For electrical contractors, the schemes we are most often asked about are CHAS and SafeContractor. Each has its own application process and verification requirements, all of which are set by the scheme provider rather than by us.",
          ],
          bullets: [
            "CHAS — a widely used health and safety assessment scheme for contractors.",
            "SafeContractor — a health and safety accreditation used across many sectors.",
            "Both schemes focus heavily on how you manage risk and document your health and safety arrangements.",
          ],
        },
        {
          heading: "Health and safety, given the risks of electrical work",
          paragraphs: [
            "Health and safety sits at the centre of electrical contracting. Accreditation schemes and ISO 45001 both ask you to show that risks are identified, procedures are followed and responsibilities are clearly assigned.",
            "For electrical contractors this often means having clear arrangements for safe isolation, working on or near live systems, working at height and coordinating with other trades on site. Much of the work involved is about making sure what you already do is properly documented and consistently applied.",
            "It can also highlight gaps — such as outdated risk assessments, missing method statements or incomplete records — that are worth addressing regardless of any application.",
          ],
        },
        {
          heading: "ISO 45001 for electrical safety management",
          paragraphs: [
            "ISO 45001 is the international standard for occupational health and safety management. It provides a structured framework for managing the health and safety risks that electrical contractors deal with every day.",
            "The standard builds on the same themes that contractor accreditation schemes assess, so there is often overlap between the two. For contractors working towards both, the underlying safety management work can support each other.",
            "Because each standard has its own dedicated requirements, it is usually best to understand them properly before starting rather than treating certification as a single box-ticking exercise.",
          ],
        },
        {
          heading: "ISO 9001 for quality and consistent delivery",
          paragraphs: [
            "ISO 9001 covers quality management and helps a business deliver work consistently. For electrical contractors, that can mean clearer processes for design, installation, testing and handover.",
            "It is particularly relevant where clients expect a predictable standard of work across multiple projects, and where documentation such as certificates, test results and as-built records need to be reliable.",
            "Alongside ISO 45001, ISO 9001 gives clients a recognised way to see that your business operates to established management standards rather than on an ad-hoc basis.",
          ],
        },
        {
          heading: "Pre-qualification for commercial and industrial work",
          paragraphs: [
            "Commercial and industrial work is often secured through pre-qualification questionnaires and tender processes. These routinely ask for evidence of accreditation and certification, insurance and health and safety documentation.",
            "Having your accreditation in place can make completing these questionnaires quicker and give a buyer a clear, verifiable record to assess. It is always one factor among several, and holding an accreditation does not guarantee that work will be awarded — the decision is made by the client or main contractor.",
          ],
        },
        {
          heading: "How Riskwood helps electrical contractors",
          paragraphs: [
            "We help you understand exactly which certifications and accreditations your business actually needs, then support the preparation work involved — from compliance documentation and procedures through to getting ready for assessment.",
            "Once you are accredited or certified, we can also help you keep it that way, with ongoing support for renewals, records and the surveillance audits that come with maintaining a certificate.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Which accreditation do I need to work on commercial sites?",
          a: "It depends on the client and the project. Many ask for a recognised contractor accreditation such as CHAS or SafeContractor, and some also expect ISO certification for larger or higher-risk work. We can help you understand what the clients you are targeting actually require.",
        },
        {
          q: "Do I need ISO 45001 as well as contractor accreditation?",
          a: "Not always, but they serve different purposes. Contractor accreditation verifies core information for pre-qualification, while ISO 45001 demonstrates that you operate to a recognised health and safety management standard. Some clients ask for both. We can review your situation and advise on what is realistically needed.",
        },
        {
          q: "Can Riskwood guarantee my electrical business will be accredited?",
          a: "No. Accreditation and certification decisions are made by the independent schemes and certification bodies, not by us. Our role is to help you prepare thoroughly so your application or assessment has the best possible chance.",
        },
        {
          q: "How do I keep my accreditations once I have them?",
          a: "Accreditations and certificates need renewing and maintaining. We offer managed accreditation and ongoing support services so renewal dates, documentation and audit requirements are handled without leaving you exposed to a missed deadline.",
        },
      ]}
      related={[
        { label: "CHAS Accreditation", href: "/chas-accreditation" },
        { label: "SafeContractor Accreditation", href: "/safecontractor-accreditation" },
        { label: "ISO 45001 Consultancy", href: "/iso-45001-consultants" },
        { label: "ISO 9001 Consultancy", href: "/iso-9001-consultants" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
      ]}
      cta={{
        heading: "Need help with accreditation as an electrical contractor?",
        text: "Tell us about the work you carry out and the clients you are targeting. We'll help you understand the requirements and the support available.",
      }}
    />
  );
}
