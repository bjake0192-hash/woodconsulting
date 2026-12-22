import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO 45001 Consultants UK | Health & Safety Certification",
  description:
    "Get professional ISO 45001 consultancy and certification support. Riskwood helps UK businesses prepare their health and safety management systems.",
  alternates: { canonical: "/iso-45001-consultants" },
  openGraph: {
    title: "ISO 45001 Consultants UK | Health & Safety Certification",
    description:
      "Professional ISO 45001 consultancy and certification support for UK businesses preparing their health and safety management systems.",
    url: "https://riskwood.co.uk/iso-45001-consultants",
    type: "website",
  },
};

export default function ISO45001ConsultantsPage() {
  return (
    <ServicePage
      eyebrow="ISO Certification"
      title="ISO 45001 Consultancy"
      intro="ISO 45001 is the international standard for occupational health and safety management. Riskwood helps UK businesses put a clear, workable health and safety management system in place and prepare for the independent certification audit."
      image="/svc-iso-45001.webp"
      imageAlt="Site supervisor reviewing a health and safety checklist"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "ISO 45001" }]}
      sections={[
        {
          heading: "What is ISO 45001?",
          paragraphs: [
            "ISO 45001 is the globally recognised standard for Occupational Health and Safety (OH&S) management systems. It provides a structured framework for protecting the health, safety and wellbeing of everyone affected by your work.",
            "Rather than prescribing one fixed way of working, it asks you to understand the risks in your organisation, set your own objectives and build processes that control those risks and improve over time.",
          ],
        },
        {
          heading: "Occupational health and safety management in practice",
          paragraphs: [
            "A health and safety management system is the organised way your business handles safety, from day-to-day controls to how you plan for emergencies and learn from incidents. It brings together the things you already do and fills in the gaps.",
            "Done well, it gives your team clear expectations, makes responsibilities visible and creates a consistent approach that does not rely on one person holding everything together.",
          ],
        },
        {
          heading: "Identifying workplace risks",
          paragraphs: [
            "The starting point is understanding where harm could arise. We work with you to map out the hazards in your operations and to think about who could be affected, including staff, contractors, visitors and the public.",
          ],
          bullets: [
            "Identifying hazards across your sites, activities and equipment.",
            "Assessing the likelihood and severity of harm to prioritise controls.",
            "Recognising risks to contractors, visitors and members of the public.",
            "Reviewing risks as your work, premises or workforce change.",
          ],
        },
        {
          heading: "Managing health and safety procedures",
          paragraphs: [
            "Once risks are understood, ISO 45001 looks for evidence that they are controlled through clear procedures and that those procedures are actually followed. We help you build arrangements that reflect the reality of your work.",
          ],
          bullets: [
            "Permit-to-work and safe systems of work where they are needed.",
            "Selection, maintenance and correct use of equipment and PPE.",
            "Emergency planning, first aid and evacuation arrangements.",
            "Health surveillance and wellbeing considerations where relevant.",
          ],
        },
        {
          heading: "Staff responsibilities and involvement",
          paragraphs: [
            "ISO 45001 places emphasis on worker participation. Safety works best when people at every level understand their part and are given a genuine route to raise concerns and contribute.",
            "We help you define roles and responsibilities clearly, from managers and supervisors to frontline staff, and set up ways for workers to be consulted on matters that affect their health and safety.",
          ],
        },
        {
          heading: "Incident management and learning",
          paragraphs: [
            "How you respond to incidents and near misses says a great deal about a safety system. ISO 45001 expects you to report, investigate and act on what you find so that recurring problems are tackled at the root.",
            "We help you put in place straightforward processes for reporting and investigation, and for turning the findings into practical improvements rather than filed-away reports.",
          ],
        },
        {
          heading: "Documentation requirements",
          paragraphs: [
            "ISO 45001 requires documented information, but the amount should suit your business. We build documentation that supports how you work, rather than adding layers of paperwork that nobody uses.",
          ],
          bullets: [
            "A health and safety policy and clear objectives.",
            "Procedures covering the activities that carry significant risk.",
            "Records that show controls are in place and being followed.",
            "A controlled way of keeping documents current and authorised.",
          ],
        },
        {
          heading: "Internal audits and certification preparation",
          paragraphs: [
            "Internal audits help you confirm that your system is working and identify anything to address before the external assessment. We carry out or support these audits and help you close out the findings.",
            "The certification audit is conducted by an independent, accredited certification body. They make the final decision on whether your system meets the standard and whether to grant certification.",
          ],
        },
        {
          heading: "Who benefits from ISO 45001?",
          paragraphs: [
            "The standard suits organisations where people work with physical risk, on sites, or in environments where safety is a core concern. Typical examples include:",
          ],
          bullets: [
            "Construction companies coordinating multiple trades and site hazards.",
            "Contractors working on client premises and under others' safety rules.",
            "Manufacturing businesses running plant, machinery and production lines.",
            "Facilities management companies looking after buildings and grounds.",
          ],
        },
        {
          heading: "Ongoing management",
          paragraphs: [
            "A certified system needs to be kept alive. That means maintaining records, acting on incidents and changes, and passing regular surveillance audits to hold on to your certificate.",
            "Our ongoing compliance support and managed accreditation packages help keep your health and safety management system current, so your obligations and renewal dates stay under control.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Is ISO 45001 a legal requirement?",
          a: "ISO 45001 is a voluntary standard, not a law. However, many organisations find that it helps them meet their health and safety duties in an organised way. We are not legal advisers and do not provide legal advice.",
        },
        {
          q: "Can ISO 45001 be integrated with ISO 9001 or ISO 14001?",
          a: "Yes. These standards share a common structure, so it is often efficient to build and manage them together as an integrated management system.",
        },
        {
          q: "Do you guarantee certification?",
          a: "No consultancy can guarantee the certification outcome. That decision is made by the independent, accredited certification body. We prepare you thoroughly and run internal audits so you are ready.",
        },
        {
          q: "We already have health and safety arrangements — is ISO 45001 still worth it?",
          a: "It can be. Many businesses already have good practices in place, and ISO 45001 helps formalise them into a consistent, auditable management system that demonstrates control.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultants", href: "/iso-9001-consultants" },
        { label: "ISO 14001 Consultants", href: "/iso-14001-consultants" },
        { label: "ISO Internal Audits", href: "/iso-internal-audits" },
        { label: "CHAS Accreditation", href: "/chas-accreditation" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
      ]}
      cta={{
        heading: "Ready to build a stronger safety management system?",
        text: "Get in touch and we'll help you understand what ISO 45001 involves and how it would work for your business.",
      }}
    />
  );
}
