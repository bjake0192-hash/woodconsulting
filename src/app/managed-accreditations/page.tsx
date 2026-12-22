import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Managed Accreditations UK | Ongoing Compliance Support",
  description:
    "Keep your accreditations and ISO certifications up to date with Riskwood's managed accreditation service, including renewals, documentation and ongoing support.",
  alternates: { canonical: "/managed-accreditations" },
  openGraph: {
    title: "Managed Accreditations UK | Ongoing Compliance Support",
    description:
      "Ongoing managed accreditation support for UK businesses, including renewals, documentation and compliance monitoring.",
    url: "https://riskwood.co.uk/managed-accreditations",
    type: "website",
  },
};

export default function ManagedAccreditationsPage() {
  return (
    <ServicePage
      eyebrow="Managed Compliance"
      title="Managed Accreditations"
      intro="Winning an accreditation is the start, not the finish. Riskwood manages the renewals, records and requirements on your behalf so your certifications stay valid and you are never caught out by a missed deadline."
      image="/svc-managed.webp"
      imageAlt="Consultant managing compliance records at a desk"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "Managed Accreditations" }]}
      sections={[
        {
          heading: "What managed accreditation means",
          paragraphs: [
            "Managed accreditations are an ongoing service. Instead of treating a certification as a project that finishes on the day the certificate arrives, we stay involved to make sure the systems, documents and dates that hold it in place keep working.",
            "In practice this means Riskwood takes responsibility for the routine compliance tasks a certified business has to complete — from keeping records current to making sure nothing falls due without warning.",
          ],
        },
        {
          heading: "Why businesses need ongoing support",
          paragraphs: [
            "Standards and accreditations are not static. Requirements evolve, auditors return on a set cycle, and the evidence that proves you are still compliant has to be kept up to date. A business that was well prepared last year can still be caught short if nobody is watching the calendar.",
            "Most businesses do not have a dedicated compliance manager. That work usually falls to an owner, an office manager or a site supervisor who already has a full set of responsibilities.",
          ],
          bullets: [
            "Renewal and surveillance dates that must be met to keep a certificate valid.",
            "Documentation that needs reviewing and updating as the business changes.",
            "Changes to a standard or scheme that affect what you have to do.",
            "Several accreditations running side by side, each with its own cycle.",
          ],
        },
        {
          heading: "Managing renewal dates",
          paragraphs: [
            "Every accreditation has its own renewal and audit cycle. We track those dates for you and plan the work backwards from each deadline, so renewals are handled calmly rather than in a last-minute rush.",
            "You receive clear notice of what is coming up and what is needed, well before anything is due.",
          ],
        },
        {
          heading: "Maintaining your documentation",
          paragraphs: [
            "Your policies, procedures and records need to reflect how the business operates right now. We keep that documentation under review, update it when things change and make sure the evidence an auditor would ask for is ready.",
            "That includes the routine records that build up over time and quietly prove the system is being followed.",
          ],
        },
        {
          heading: "Monitoring changing requirements",
          paragraphs: [
            "Standards and accreditation schemes are updated from time to time. We keep an eye on the requirements relevant to your business and flag anything that could affect you, so changes do not become a surprise during an audit.",
          ],
        },
        {
          heading: "Avoiding missed renewals and managing multiple accreditations",
          paragraphs: [
            "A single missed deadline can suspend a certificate and, in some cases, force a business to start again. For organisations holding several accreditations, the risk of something slipping through the net only grows.",
            "We bring all of your accreditations into one managed view, so deadlines, documentation and audits across different schemes are coordinated rather than managed in isolation.",
          ],
        },
        {
          heading: "Reducing the administrative burden",
          paragraphs: [
            "Compliance administration is necessary but rarely the best use of your team's time. By taking it on, we free your people to focus on the work that earns money while knowing the paperwork is in safe hands.",
          ],
        },
        {
          heading: "Keep Your Accreditations Up to Date Without the Administrative Headache.",
          paragraphs: [
            "Our managed service is built around the day-to-day reality of running a certified business. We hold the knowledge, watch the dates and keep the records current on your behalf.",
            "The aim is simple: you stay accredited, you stay audit-ready and you are not distracted by a pile of compliance tasks you did not plan for.",
          ],
          bullets: [
            "A single point of contact for all of your accreditations.",
            "Renewal dates planned in advance rather than reacted to.",
            "Documentation kept current and audit-ready.",
            "Early warning of changes that affect your requirements.",
          ],
        },
        {
          heading: "How our pricing works",
          paragraphs: [
            "Managed accreditations are available from £20 per month. This is a starting price, and the exact cost depends on which accreditations you need to maintain and the size of your business — a small firm holding one certificate and a larger organisation holding several will not have the same requirement.",
            "We would rather quote accurately than promise a fixed figure up front, so we agree the scope with you before confirming a price. Get in touch and we will talk through what your particular accreditations involve.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Does a managed service guarantee I keep my accreditation?",
          a: "No service can guarantee the outcome of a certification or accreditation decision — that rests with the independent assessment body. What we do is keep requirements, renewals and records properly managed so you go into every assessment fully prepared.",
        },
        {
          q: "Can you manage more than one accreditation at once?",
          a: "Yes. We regularly manage several accreditations and ISO certifications side by side, coordinating their separate cycles so nothing clashes or slips.",
        },
        {
          q: "Is the price fixed at £20 per month?",
          a: "No. £20 per month is our starting price. The exact fee depends on the accreditations you need and the size of your business, which we confirm with you before any work begins.",
        },
        {
          q: "Do I still need to be involved?",
          a: "You remain responsible for your business and its compliance, but we take on the routine management of dates, documents and requirements so your involvement is light and focused.",
        },
      ]}
      related={[
        { label: "Ongoing Compliance Support", href: "/ongoing-compliance-support" },
        { label: "Internal Audits", href: "/iso-internal-audits" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "CHAS Accreditation", href: "/chas-accreditation" },
        { label: "All Services", href: "/accreditations" },
      ]}
      cta={{
        heading: "Stop chasing renewal dates",
        text: "Tell us which accreditations you hold and we'll explain how managed support keeps them current — and what it would cost for your business.",
      }}
    />
  );
}
