import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO Certification for Facilities Management Companies",
  description:
    "Riskwood helps UK facilities management companies achieve ISO 9001, ISO 14001 and ISO 45001 certification and manage contractor and supply chain compliance.",
  alternates: { canonical: "/iso-certification-facilities-management" },
  openGraph: {
    title: "ISO Certification for Facilities Management Companies",
    description:
      "ISO certification and compliance support for UK facilities management companies, covering quality, environmental and health and safety management.",
    url: "https://riskwood.co.uk/iso-certification-facilities-management",
    type: "website",
  },
};

export default function FacilitiesManagementIndustryPage() {
  return (
    <ServicePage
      eyebrow="Industry"
      title="ISO Certification & Accreditation for Facilities Management"
      intro="Facilities management businesses are judged on how consistently they deliver across many sites, contracts and subcontractors. Riskwood helps UK FM companies put the certification and compliance arrangements in place that clients, landlords and frameworks expect."
      image="/industry-facilities.webp"
      imageAlt="Facilities management professional inspecting a commercial building"
      breadcrumbs={[{ label: "Industries", href: "/industries" }, { label: "Facilities Management" }]}
      sections={[
        {
          heading: "Why facilities management companies need certification",
          paragraphs: [
            "Facilities management is delivered through people — cleaners, maintenance engineers, security staff and reception teams — spread across client sites that your business does not own. That makes consistency and control the hard part, and it is exactly what clients want reassurance about before awarding a contract.",
            "Certification gives a buyer a verifiable picture of how your business is run. Rather than taking assurances on trust, a client or landlord can see that an independent organisation has assessed your quality, environmental and health and safety arrangements.",
            "For larger contracts and framework agreements, recognised certification is increasingly treated as a baseline requirement. Holding it can make the difference between being shortlisted and being screened out during pre-qualification.",
          ],
        },
        {
          heading: "Service consistency across sites and contracts",
          paragraphs: [
            "ISO 9001 is the quality management standard most FM businesses start with. It focuses on running services in a repeatable, controlled way so that the standard of delivery does not depend on which site, shift or team is involved.",
            "In practice this means documented processes, clear responsibilities, agreed service levels and a structured way of handling problems when they arise. For an FM provider juggling a shopping centre, an office portfolio and a distribution site at the same time, that structure is what keeps delivery reliable.",
            "ISO 9001 also supports a stronger bid. A buyer assessing several FM companies can see that your operations are managed to a recognised standard rather than improvised on site.",
          ],
        },
        {
          heading: "Managing environmental responsibilities on client estates",
          paragraphs: [
            "FM companies often manage environmental matters on behalf of their clients — energy use, waste streams, recycling, water and grounds across the estate. Those responsibilities sit with you operationally even though the asset belongs to the client.",
            "ISO 14001 helps you manage that systematically: identifying the areas where your activities have an impact, setting controls and keeping the records that show they are followed. This matters for clients with their own environmental reporting and sustainability targets, who need their FM partner to support, not undermine, those commitments.",
          ],
          bullets: [
            "Energy and utilities monitoring across managed sites.",
            "Waste segregation, recycling and controlled disposal.",
            "Grounds, water and building services environmental controls.",
            "Evidence to support a client's own environmental and sustainability reporting.",
          ],
        },
        {
          heading: "Health and safety across dispersed sites",
          paragraphs: [
            "ISO 45001 covers occupational health and safety, and it is where facilities management faces its toughest challenge. Your teams work at sites you do not control, often outside normal hours, frequently alone and alongside other contractors.",
            "The standard asks you to demonstrate that risks are identified, procedures are followed and people are trained and competent, whatever site they happen to be on. Lone working, working at height, handling chemicals and operating plant are all areas where that discipline is essential.",
            "Much of the work is about tightening what you already do so it is documented consistently and can be evidenced, rather than starting from nothing. It also tends to surface gaps — outdated risk assessments, incomplete training records — that are worth fixing regardless of any certification goal.",
          ],
        },
        {
          heading: "Contractors and supply chain compliance",
          paragraphs: [
            "Facilities management sits at the centre of a supply chain. You hold accreditation to win work, and in turn you engage subcontractors — specialist trades, cleaning firms, security providers — who must be able to demonstrate their own compliance before they set foot on a client site.",
            "That puts an FM provider in two positions at once: as a supplier that must prove itself, and as a party responsible for checking others. Getting this right means a robust process for vetting subcontractors, holding their certification and insurance records, and reviewing them over time.",
            "Structured systems help you meet that obligation consistently instead of chasing paperwork contract by contract, and they give clients confidence that everyone working on their estate is properly controlled.",
          ],
        },
        {
          heading: "Pre-qualification and tender readiness",
          paragraphs: [
            "FM work is commonly won through tenders and pre-qualification questionnaires that ask for evidence of certification, insurance, health and safety documentation and supply chain controls.",
            "Having your certification in place makes these submissions quicker to complete and easier for a buyer to assess. It is always one consideration among several, and holding certification does not guarantee that a contract will be awarded — that decision rests with the client.",
          ],
        },
        {
          heading: "How Riskwood helps facilities management businesses",
          paragraphs: [
            "We help you work out which certifications and accreditations your business genuinely needs, then support the preparation involved — from policies, procedures and records through to getting ready for assessment and the subcontractor controls that sit alongside them.",
            "Once you are certified, we can help you stay that way. Our ongoing support covers the surveillance audits, renewals and record-keeping that come with maintaining a certificate across a growing estate.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Which ISO standards should a facilities management company work towards?",
          a: "Most FM businesses start with ISO 9001 for consistent service delivery. ISO 45001 is often just as important given the safety risks across dispersed sites, and ISO 14001 is relevant where you manage environmental matters on behalf of clients. Which combination suits you depends on the contracts and clients you target, and we can help you assess that.",
        },
        {
          q: "Do I need to check my subcontractors as well as hold certification myself?",
          a: "In practice, yes. Clients and frameworks expect FM providers to control their supply chain, which usually means verifying that subcontractors hold the relevant certification, insurance and health and safety documentation. We can help you build a practical process for that.",
        },
        {
          q: "Can Riskwood guarantee my business will be certified?",
          a: "No. Certification decisions are made by the independent certification bodies, not by us. Our role is to help you prepare thoroughly so your assessment has the best possible chance.",
        },
        {
          q: "How do we maintain certification across multiple sites?",
          a: "Certification has to be maintained through surveillance audits and renewals, and multi-site operations add complexity. We offer ongoing compliance support so audit dates, records and documentation are managed without leaving you exposed to a missed deadline.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultancy", href: "/iso-9001-consultants" },
        { label: "ISO 14001 Consultancy", href: "/iso-14001-consultants" },
        { label: "ISO 45001 Consultancy", href: "/iso-45001-consultants" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "Ongoing Compliance Support", href: "/ongoing-compliance-support" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "ISO Internal Audits", href: "/iso-internal-audits" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "Talk to Riskwood", href: "/contact" },
      ]}
      cta={{
        heading: "Let's get your facilities management business certified",
        text: "Tell us about the sites you manage and the clients you serve. We'll help you understand which certifications and compliance arrangements fit your business.",
      }}
    />
  );
}
