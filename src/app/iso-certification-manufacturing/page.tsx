import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO Certification for Manufacturers | ISO 9001 & More",
  description:
    "Riskwood helps UK manufacturers achieve ISO 9001, ISO 14001 and ISO 45001 certification. Support with quality, environmental and safety management systems.",
  alternates: { canonical: "/iso-certification-manufacturing" },
  openGraph: {
    title: "ISO Certification for Manufacturers | ISO 9001 & More",
    description:
      "ISO 9001, ISO 14001 and ISO 45001 certification support for UK manufacturers, from gap analysis through to certification.",
    url: "https://riskwood.co.uk/iso-certification-manufacturing",
    type: "website",
  },
};

export default function ManufacturingIndustryPage() {
  return (
    <ServicePage
      eyebrow="Industry"
      title="ISO Certification & Accreditation for Manufacturers"
      intro="Manufacturers are increasingly expected to run to recognised management standards, both to satisfy larger customers and to improve how the business performs day to day. Riskwood helps UK manufacturers work towards ISO certification that fits the way they actually operate."
      image="/industry-manufacturing.webp"
      imageAlt="Manufacturing production line in a factory"
      breadcrumbs={[{ label: "Industries", href: "/industries" }, { label: "Manufacturing" }]}
      sections={[
        {
          heading: "Why manufacturers pursue ISO certification",
          paragraphs: [
            "Manufacturing is built on consistency. Customers expect products made to specification, delivered on time and free from defects, and buyers increasingly want to see that a supplier is managed to a recognised standard.",
            "ISO certification gives a manufacturer a structured, externally recognised way to demonstrate that its processes are controlled and repeatable. Rather than relying on assurances, a buyer can see that an independent certification body has assessed how the business works.",
            "Just as importantly, the underlying management systems can genuinely improve performance — reducing waste, cutting rework and making problems easier to trace and fix.",
          ],
        },
        {
          heading: "ISO 9001 — quality management",
          paragraphs: [
            "ISO 9001 is the international standard for quality management. For a manufacturer it is about controlling the processes that determine product quality, from incoming materials and production through to inspection, despatch and after-sales.",
            "Putting ISO 9001 in place typically means clearer procedures, defined responsibilities and better records. Done well, it reduces defects and variation, makes deliveries more reliable and helps the business spot problems before they reach the customer.",
            "It is often the first standard a manufacturer adopts, and the foundation on which other standards can be built.",
          ],
        },
        {
          heading: "ISO 14001 — environmental management",
          paragraphs: [
            "ISO 14001 covers environmental management. Manufacturing has a direct environmental footprint through the materials it uses, the waste it produces and the energy it consumes.",
            "The standard provides a framework for identifying those impacts and managing them systematically — for example through better material efficiency, clearer waste handling and closer attention to energy use.",
            "For manufacturers facing environmental questions from customers or in tenders, ISO 14001 offers a recognised way to show that these matters are being managed rather than overlooked.",
          ],
        },
        {
          heading: "ISO 45001 — workshop and production safety",
          paragraphs: [
            "ISO 45001 is the standard for occupational health and safety management. Manufacturing environments bring their own risks, from machinery and moving loads to dust, noise and manual handling.",
            "The standard asks you to identify hazards, control risks and assign clear responsibilities, and to show that these arrangements are applied consistently rather than on an informal basis.",
            "Much of the work involved is about documenting and tightening what is already happening on the shop floor, which can also surface gaps worth addressing regardless of certification.",
          ],
        },
        {
          heading: "Charitable and quality management for manufacturers",
          paragraphs: [
            "Quality management is not only a commercial matter. Manufacturers that supply charitable, healthcare or regulated organisations are often asked to demonstrate the same discipline around consistency and traceability.",
            "A well-run quality management system helps ensure that what is produced matches what was specified, and that records are reliable enough to support traceability, complaints handling and any investigations that arise.",
            "We help manufacturers design systems that meet these expectations without creating unnecessary paperwork for the people on the shop floor.",
          ],
        },
        {
          heading: "Supplier requirements and larger customers",
          paragraphs: [
            "A recurring reason manufacturers approach us is pressure from their customers. Larger buyers, and those with their own certified systems, frequently require their suppliers to hold recognised certification.",
            "When a supplier is not certified, it can become a barrier to winning or retaining work, particularly as part of a formal supply chain or framework.",
            "Meeting those supplier requirements gives a manufacturer a clearer route into larger accounts and makes it easier to answer the questions buyers ask about quality, environment and safety.",
          ],
        },
        {
          heading: "Certification, tenders and how Riskwood helps",
          paragraphs: [
            "Manufacturing work is often won through tenders and supplier approval processes that ask for evidence of certification, environmental management and health and safety arrangements. Having it in place can make these responses quicker and stronger.",
            "We help you understand which standards your business actually needs, carry out a gap analysis against the requirements and support the preparation work — from documentation and procedures through to getting ready for assessment.",
            "Once you are certified, we can also help you keep it that way, with internal audit and ongoing support for the surveillance audits that come with maintaining a certificate. Certification decisions are always made by the independent certification body, not by us.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Which ISO standard should a manufacturer start with?",
          a: "Most manufacturers start with ISO 9001, as it covers the quality management processes that underpin everything else. ISO 14001 and ISO 45001 are then added depending on customer requirements, the risks in your operation and your environmental impacts. We can help you decide what is realistic for your business.",
        },
        {
          q: "Do we need ISO 14001 if we are a small manufacturer?",
          a: "Not always. Whether it is needed depends on the customers you serve, the tenders you respond to and the environmental impacts of your processes. Some buyers ask for it, particularly where waste, materials and energy use are significant. We can review your situation and advise.",
        },
        {
          q: "Can Riskwood guarantee we will pass certification?",
          a: "No. Certification decisions are made by the independent certification body, not by us. Our role is to help you prepare thoroughly, with gap analysis, documentation and internal audit, so your assessment has the best possible chance.",
        },
        {
          q: "How do we maintain certification once we have it?",
          a: "Certificates need maintaining through internal audits and periodic surveillance audits by the certification body. We offer internal audit and ongoing compliance support so these obligations are managed without leaving you exposed to a lapse.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultancy", href: "/iso-9001-consultants" },
        { label: "ISO 14001 Consultancy", href: "/iso-14001-consultants" },
        { label: "ISO 45001 Consultancy", href: "/iso-45001-consultants" },
        { label: "ISO Internal Audits", href: "/iso-internal-audits" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "Ongoing Compliance Support", href: "/ongoing-compliance-support" },
      ]}
      cta={{
        heading: "Ready to certify your manufacturing business?",
        text: "Tell us which standards your customers are asking for and how your operation works. We'll help you understand the requirements and the support available.",
      }}
    />
  );
}
