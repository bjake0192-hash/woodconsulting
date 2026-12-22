import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO Certification for Logistics Companies | ISO 9001 & More",
  description:
    "Riskwood helps UK logistics and transport companies achieve ISO 9001, ISO 14001 and ISO 45001 certification, covering depots, drivers, fleet and warehouse operations.",
  alternates: { canonical: "/iso-certification-logistics" },
  openGraph: {
    title: "ISO Certification for Logistics Companies | ISO 9001 & More",
    description:
      "ISO certification support for UK logistics companies, covering operational consistency, environmental management of fleet and fuel, and workplace health and safety.",
    url: "https://riskwood.co.uk/iso-certification-logistics",
    type: "website",
  },
};

export default function LogisticsIndustryPage() {
  return (
    <ServicePage
      eyebrow="Industry"
      title="ISO Certification & Accreditation for Logistics Companies"
      intro="Logistics businesses are judged on reliability, cost control and safety, and they are increasingly asked to prove how they manage all three. Riskwood helps UK logistics companies put ISO certification and compliance arrangements in place that clients and partners expect."
      image="/industry-logistics.webp"
      imageAlt="Warehouse racking with a forklift in a logistics operation"
      breadcrumbs={[{ label: "Industries", href: "/industries" }, { label: "Logistics" }]}
      sections={[
        {
          heading: "Why logistics companies need certification",
          paragraphs: [
            "Logistics is a promise-driven industry. Customers contract you to move goods on time, in the right condition and at an agreed cost, and their own operations often rely on you doing exactly that. They also want to know that the way you work is safe and responsibly managed.",
            "Certification gives customers and partners a verifiable picture of how your business operates, assessed by an independent organisation rather than taken on trust. For larger contracts, retailers, manufacturers and 3PL frameworks, recognised certification is often a supply chain expectation.",
            "It is rarely the only thing a customer considers, and holding certification does not guarantee that work will be awarded — the decision rests with the customer. But it removes a common reason for being ruled out during pre-qualification.",
          ],
        },
        {
          heading: "Operational consistency across depots and routes",
          paragraphs: [
            "A logistics business runs on process. Goods are collected, sorted, stored, loaded, moved and delivered through a chain of handovers, and any weak link shows up as a late delivery or a damaged item.",
            "ISO 9001 focuses on running those processes consistently so that a customer gets the same reliable result regardless of which depot handles the consignment, which driver is on the route or which shift is running. That means documented procedures, defined responsibilities and a structured approach to sorting out problems when they occur.",
            "Consistency is what turns a promise into something a customer can depend on, and it is a strong foundation for scaling the operation without letting standards slip.",
          ],
          bullets: [
            "Consistent handling and handover between depots and routes.",
            "Documented procedures that hold regardless of shift or location.",
            "Structured handling of complaints, damage and delivery failures.",
            "Clear responsibilities so accountability does not fall through the gaps.",
          ],
        },
        {
          heading: "Reducing the environmental impact of transport and warehousing",
          paragraphs: [
            "Logistics has a significant environmental footprint — fuel consumption, vehicle emissions, packaging and warehouse waste — and customers increasingly want their supply chain partners to manage it.",
            "ISO 14001 helps you identify where your operations have an environmental impact and put controls in place. That can cover route planning and vehicle efficiency, management of fuel, waste segregation at depots and the handling of packaging materials and returns.",
            "Many of your customers publish sustainability targets of their own, and they rely on logistics partners to help rather than hinder those commitments. ISO 14001 gives you a structured way to evidence how you manage your environmental responsibilities.",
          ],
        },
        {
          heading: "Health and safety for drivers and warehouse staff",
          paragraphs: [
            "Logistics carries a broad range of workplace risks. Drivers face long hours on the road and the demands of loading and unloading. Warehouse teams work around vehicles, moving equipment, pallets and manual handling.",
            "ISO 45001 covers occupational health and safety and asks you to show that these risks are identified, procedures are followed and people are trained and competent. That spans driver management and vehicle checks through to safe practices on the warehouse floor.",
            "As with other sectors, much of the work is about making sure what you already do is properly documented and consistently applied. It also tends to highlight gaps — such as incomplete training records or out-of-date risk assessments — that are worth addressing whatever your certification plans are.",
          ],
        },
        {
          heading: "Structured internal auditing",
          paragraphs: [
            "Both ISO certification and day-to-day quality depend on checking that your processes are actually being followed. Internal auditing provides that check, catching issues while they are still small and giving you evidence for management review.",
            "For a multi-depot operation, a structured internal audit programme helps you compare sites against the same standard and identify where one is drifting. It turns certification from a one-off exercise into a way of operating.",
            "If you already hold certification, internal audits are also a condition of maintaining it, so building the discipline early pays off when surveillance audits come around.",
          ],
        },
        {
          heading: "Documentation that stands up to scrutiny",
          paragraphs: [
            "Certification and customer requirements both depend on documentation — policies, procedures, records, registers and evidence that your controls work. For logistics this spans driver and vehicle records, safety procedures, training logs and environmental monitoring.",
            "Having this in good order makes customer audits, tender submissions and certification assessments far quicker to handle. It also means that when a customer or assessor asks for evidence, you can produce it without a scramble.",
          ],
        },
        {
          heading: "How Riskwood helps logistics businesses",
          paragraphs: [
            "We help you establish which certifications and accreditations your business actually needs, then support the preparation involved — from procedures and documentation to the internal audit discipline and readiness for assessment.",
            "Once you are certified, we offer ongoing compliance support so renewals, records and the surveillance audits that come with maintaining a certificate are handled without leaving you exposed to a missed deadline.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Which ISO standards are most relevant to a logistics company?",
          a: "ISO 9001 is the usual starting point because it underpins reliable, repeatable operations. ISO 45001 is highly relevant given the road and warehouse risks, and ISO 14001 matters increasingly because of fuel, emissions and customer sustainability expectations. The right combination depends on your customers and operations, and we can help you work that out.",
        },
        {
          q: "Will ISO certification help us win larger contracts?",
          a: "Recognised certification is often a supply chain requirement for larger contracts, retailers and frameworks, so it can remove a common barrier during pre-qualification. It is one factor among several, and holding certification does not guarantee that work will be awarded — that decision is made by the customer.",
        },
        {
          q: "Can Riskwood guarantee my logistics business will be certified?",
          a: "No. Certification decisions are made by the independent certification bodies, not by us. Our role is to help you prepare thoroughly so your assessment has the best possible chance.",
        },
        {
          q: "How does certification work across multiple depots?",
          a: "Multi-site operations add complexity because the standard has to be met consistently everywhere, not just at head office. We can help you build the internal audit and documentation discipline that keeps every site aligned, and support you through the audits that maintain your certificate.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultancy", href: "/iso-9001-consultants" },
        { label: "ISO 14001 Consultancy", href: "/iso-14001-consultants" },
        { label: "ISO 45001 Consultancy", href: "/iso-45001-consultants" },
        { label: "ISO Internal Audits", href: "/iso-internal-audits" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "Ongoing Compliance Support", href: "/ongoing-compliance-support" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "Talk to Riskwood", href: "/contact" },
      ]}
      cta={{
        heading: "Get your logistics business ISO ready",
        text: "Tell us about your depots, fleet and the customers you serve. We'll help you understand which certifications and compliance arrangements fit your operation.",
      }}
    />
  );
}
