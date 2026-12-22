import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO Certification for Construction Companies | Accreditations",
  description:
    "Riskwood helps UK construction companies achieve ISO certification and contractor accreditations such as CHAS, SafeContractor and Constructionline. Speak to us about your requirements.",
  alternates: { canonical: "/iso-certification-construction" },
  openGraph: {
    title: "ISO Certification for Construction Companies | Accreditations",
    description:
      "ISO certification and contractor accreditation support for UK construction companies, including CHAS, SafeContractor and Constructionline.",
    url: "https://riskwood.co.uk/iso-certification-construction",
    type: "website",
  },
};

export default function ConstructionIndustryPage() {
  return (
    <ServicePage
      eyebrow="Industry"
      title="ISO Certification & Accreditation for Construction Companies"
      intro="Construction businesses are regularly asked to prove their quality, environmental and health and safety arrangements before they can tender for work. Riskwood helps UK construction companies put the certification and accreditation in place that clients and main contractors expect."
      image="/industry-construction.webp"
      imageAlt="Construction site with a crane and steel frame"
      breadcrumbs={[{ label: "Industries", href: "/industries" }, { label: "Construction" }]}
      sections={[
        {
          heading: "Why construction companies need certification and accreditation",
          paragraphs: [
            "Construction is a sector where clients and main contractors need confidence before they place work. They want to know that a company can deliver consistently, manages its environmental responsibilities and takes health and safety seriously.",
            "Certification and accreditation are one of the clearest ways to evidence that. Rather than relying on assurances in a tender document, a buyer can see that an independent organisation has assessed how your business works.",
            "For many construction companies this is not optional in practice. Larger clients and frameworks increasingly require recognised accreditation as part of their supply chain requirements. Having the right paperwork in place can determine whether you are even considered for a project.",
          ],
        },
        {
          heading: "Contractor accreditations for construction",
          paragraphs: [
            "Contractor accreditation schemes collect and verify the core information a buyer needs about a supplier — health and safety arrangements, insurance, financial standing and legal status. They are widely used across UK construction as a way to pre-qualify companies quickly.",
            "The three schemes we are most often asked about are CHAS, SafeContractor and Constructionline. Each has its own application process and verification requirements, all of which are set by the scheme provider rather than by us.",
          ],
          bullets: [
            "CHAS — a widely used health and safety assessment scheme for contractors.",
            "SafeContractor — a health and safety accreditation used across many sectors.",
            "Constructionline — a supplier registration service with several membership levels.",
          ],
        },
        {
          heading: "ISO standards that matter in construction",
          paragraphs: [
            "Alongside contractor accreditations, many construction companies work towards formal ISO certifications. These are internationally recognised standards assessed by independent certification bodies.",
            "ISO 9001 covers quality management and helps a business deliver work consistently. ISO 14001 covers environmental management, which is relevant given the waste, materials and site impacts involved in construction. ISO 45001 covers occupational health and safety and builds on the same themes that contractor accreditation schemes assess.",
            "Because each standard has its own dedicated requirements, it is usually best to understand them properly before starting rather than treating certification as a single box-ticking exercise.",
          ],
        },
        {
          heading: "Health and safety compliance",
          paragraphs: [
            "Health and safety is central to construction. Both the accreditation schemes and ISO 45001 ask you to show that risks are identified, procedures are followed and responsibilities are clearly assigned.",
            "Much of the work involved is about making sure what you already do on site is properly documented and consistently applied. It can also highlight gaps — such as outdated risk assessments or missing records — that are worth addressing regardless of any application.",
          ],
        },
        {
          heading: "Pre-qualification and tendering",
          paragraphs: [
            "Construction work is often secured through pre-qualification questionnaires and tender processes. These routinely ask for evidence of accreditation and certification, insurance and health and safety documentation.",
            "Having your accreditation in place can make completing these questionnaires quicker and give a buyer a clear, verifiable record to assess. It is always one factor among several, and holding an accreditation does not guarantee that work will be awarded — the decision is made by the client or main contractor.",
          ],
        },
        {
          heading: "How Riskwood helps construction businesses",
          paragraphs: [
            "We help you understand exactly which certifications and accreditations your business actually needs, then support the preparation work involved — from documentation and procedures through to getting ready for assessment.",
            "Once you are accredited or certified, we can also help you keep it that way, with ongoing support for renewals, records and the surveillance audits that come with maintaining a certificate.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Which accreditation do I need to work for main contractors?",
          a: "It depends on the main contractor and the framework. Many ask for a recognised contractor accreditation such as CHAS, SafeContractor or Constructionline, and some also expect ISO certification for larger or higher-risk work. We can help you understand what the clients you are targeting actually require.",
        },
        {
          q: "Do I need ISO certification as well as contractor accreditation?",
          a: "Not always, but they serve different purposes. Contractor accreditation verifies core information for pre-qualification, while ISO certification demonstrates that you operate to a recognised management standard. Some clients ask for both. We can review your situation and advise on what is realistically needed.",
        },
        {
          q: "Can Riskwood guarantee my construction company will be accredited?",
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
        { label: "Constructionline Accreditation", href: "/constructionline-accreditation" },
        { label: "Constructionline Gold", href: "/constructionline-gold" },
        { label: "ISO 9001 Consultancy", href: "/iso-9001-consultants" },
        { label: "ISO 45001 Consultancy", href: "/iso-45001-consultants" },
        { label: "ISO 14001 Consultancy", href: "/iso-14001-consultants" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
      ]}
      cta={{
        heading: "Not sure which accreditation your construction business needs?",
        text: "Tell us about the work you carry out and the clients you are targeting. We'll help you understand the requirements and the support available.",
      }}
    />
  );
}
