import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO 14001 Consultants UK | Environmental Certification",
  description:
    "Get help achieving ISO 14001 certification. Riskwood supports UK businesses with environmental management systems, documentation and certification preparation.",
  alternates: { canonical: "/iso-14001-consultants" },
  openGraph: {
    title: "ISO 14001 Consultants UK | Environmental Certification",
    description:
      "Help achieving ISO 14001 certification for UK businesses, from environmental management systems to certification preparation.",
    url: "https://riskwood.co.uk/iso-14001-consultants",
    type: "website",
  },
};

export default function ISO14001ConsultantsPage() {
  return (
    <ServicePage
      eyebrow="ISO Certification"
      title="ISO 14001 Consultancy"
      intro="ISO 14001 is the international standard for environmental management. Riskwood helps UK businesses understand what it requires, build a practical environmental management system and prepare for an independent certification audit."
      image="/svc-iso-14001.webp"
      imageAlt="Environmental management and sustainability in the landscape"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "ISO 14001" }]}
      sections={[
        {
          heading: "What is ISO 14001?",
          paragraphs: [
            "ISO 14001 is the recognised international standard for Environmental Management Systems (EMS). It sets out a framework for understanding how an organisation interacts with the environment and for managing those impacts in a controlled, consistent way.",
            "It is not a rulebook that dictates specific environmental outcomes. Instead, it asks you to identify your significant environmental aspects, set your own objectives and put in place the processes needed to meet them and keep improving.",
          ],
        },
        {
          heading: "What an environmental management system actually is",
          paragraphs: [
            "An environmental management system is the way a business organises and documents everything that affects the environment. That can range from energy and water use, to emissions, waste, storage and the materials you buy and handle.",
            "A well-built EMS fits around how you already work. It pulls together existing good practice, closes gaps and gives you evidence that shows your approach is being followed rather than just described.",
          ],
        },
        {
          heading: "Understanding your environmental responsibilities",
          paragraphs: [
            "Before certification, it helps to be clear about which activities in your business carry environmental significance. We work through your operations with you to identify them and to decide where effort should be focused.",
          ],
          bullets: [
            "Identifying the environmental aspects and impacts of your day-to-day operations.",
            "Understanding the legal and other requirements that apply to your activities.",
            "Setting measurable environmental objectives and targets that suit your business.",
            "Making sure responsibilities for the environment are assigned within your team.",
          ],
        },
        {
          heading: "Waste management",
          paragraphs: [
            "Waste is one of the most visible environmental aspects for many businesses. A managed approach covers how waste is produced, stored, sorted and disposed of, as well as how you reduce it over time.",
            "We help you document clear procedures for waste handling and record keeping, so your arrangements are consistent and can be evidenced during the audit.",
          ],
          bullets: [
            "Procedures for segregating, storing and disposing of different waste streams.",
            "Records that show waste is handled lawfully and consistently.",
            "Practical measures to reduce waste and improve reuse and recycling.",
          ],
        },
        {
          heading: "Managing environmental risk",
          paragraphs: [
            "ISO 14001 asks you to think about risks and opportunities as well as your impacts. That includes the risk of an incident, such as a spill or pollution event, and the opportunities that come from working more efficiently.",
            "We help you build realistic controls and emergency arrangements so your team knows what to do and your system reflects the risks you actually face.",
          ],
        },
        {
          heading: "Legal and regulatory considerations",
          paragraphs: [
            "Companies in the UK must meet a range of environmental duties that vary depending on what they do, where they operate and the materials they handle. The specific obligations differ from business to business.",
            "We do not tell you which laws apply to you or give legal advice. Instead, we help you put in place a reliable way to identify, understand and keep track of your own legal and other requirements, and to show that you are managing them.",
          ],
        },
        {
          heading: "Documentation and records",
          paragraphs: [
            "ISO 14001 needs documented information, but it does not call for an oversized manual. We build documentation that is proportionate to your business and genuinely useful, rather than paperwork for its own sake.",
          ],
          bullets: [
            "An environmental policy signed off by top management.",
            "Procedures covering your significant aspects and how they are controlled.",
            "Records that demonstrate the system is operating in practice.",
            "A controlled approach to reviewing and updating documents.",
          ],
        },
        {
          heading: "Internal audits and certification preparation",
          paragraphs: [
            "We conduct or support internal audits to check that your system is working and to catch problems before the external assessment. Findings are used to make improvements rather than simply to tick a box.",
            "The certification audit itself is performed by an independent, accredited certification body. They decide whether your system meets the standard and whether to issue the certificate — that decision is theirs alone.",
          ],
        },
        {
          heading: "Which industries may benefit?",
          paragraphs: [
            "Some sectors tend to face more scrutiny of their environmental performance than others, and ISO 14001 can support how they demonstrate control. Common examples include:",
          ],
          bullets: [
            "Construction companies managing site waste, fuel and pollution risks.",
            "Manufacturers handling materials, emissions and energy use.",
            "Logistics and transport operations concerned with vehicles and fuel.",
            "Facilities management providers responsible for buildings and grounds.",
            "Electrical contractors working with waste, storage and site impacts.",
          ],
        },
        {
          heading: "Ongoing compliance",
          paragraphs: [
            "Certification is the start rather than the finish. To keep your certificate you will need to maintain the system, keep records current and pass regular surveillance audits.",
            "Our ongoing compliance support and managed accreditation services help keep your environmental management system live and your renewal dates firmly in view.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Is ISO 14001 only for large companies?",
          a: "No. ISO 14001 can be applied by organisations of any size. We scale the system to suit your operations so it is workable rather than overwhelming.",
        },
        {
          q: "Do you guarantee that we will pass certification?",
          a: "No consultancy can guarantee the outcome of a certification audit. That decision rests with the independent, accredited certification body. We focus on thorough preparation and internal audits so you go in well prepared.",
        },
        {
          q: "Can you tell us exactly which environmental laws apply to us?",
          a: "We are not legal advisers and do not give legal advice. We help you build a process to identify and track your own legal and other requirements, but you may need specialist advice on the specifics.",
        },
        {
          q: "Will we need a separate environmental manual?",
          a: "Not necessarily. We build documentation that fits your business and integrates with your existing systems wherever possible, so it stays practical.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultants", href: "/iso-9001-consultants" },
        { label: "ISO 45001 Consultants", href: "/iso-45001-consultants" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "Ongoing Compliance Support", href: "/ongoing-compliance-support" },
      ]}
      cta={{
        heading: "Ready to strengthen your environmental management?",
        text: "Talk to us about where your business is now and what an ISO 14001 system would look like for your operations.",
      }}
    />
  );
}
