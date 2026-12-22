import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Ongoing Compliance Support UK",
  description:
    "Continuing compliance support for UK businesses — renewals, documentation, internal audits and management system maintenance, all handled by Riskwood.",
  alternates: { canonical: "/ongoing-compliance-support" },
  openGraph: {
    title: "Ongoing Compliance Support UK",
    description:
      "Continuing compliance support for UK businesses, covering renewals, documentation, internal audits and management system maintenance.",
    url: "https://riskwood.co.uk/ongoing-compliance-support",
    type: "website",
  },
};

export default function OngoingComplianceSupportPage() {
  return (
    <ServicePage
      eyebrow="Continuing Support"
      title="Ongoing Compliance Support"
      intro="Compliance is not something you finish. Riskwood provides continuing support so your accreditations, documentation and management systems stay in good order long after the certificate is issued."
      image="/svc-support.webp"
      imageAlt="Consultant providing ongoing compliance support"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "Ongoing Compliance Support" }]}
      sections={[
        {
          heading: "What ongoing compliance support covers",
          paragraphs: [
            "Once you hold a standard or accreditation, there is a steady stream of work needed to keep it valid: dates to meet, documents to refresh and requirements to follow. Ongoing compliance support hands that work to us.",
            "Rather than re-engaging a consultant each time something comes up, you have a continuing relationship with people who already know your business and its systems.",
          ],
        },
        {
          heading: "Accreditation renewals",
          paragraphs: [
            "We keep track of when your renewals and assessment dates fall due and plan the preparation backwards from each one. That means the work is spread sensibly rather than bundled into a panic just before a deadline.",
            "When a renewal approaches, we make sure the evidence and documentation are in order so you go into it prepared.",
          ],
        },
        {
          heading: "Documentation",
          paragraphs: [
            "As your business changes, your documentation has to keep pace. New services, new staff and new contracts all affect what your policies and procedures should say.",
            "We review and update your documents over time, keeping them accurate, current and consistent with what your team does day to day.",
          ],
          bullets: [
            "Periodic review of policies and procedures.",
            "Updates when your business or its services change.",
            "Keeping records and evidence in order.",
            "Maintaining control of document versions.",
          ],
        },
        {
          heading: "Internal audits",
          paragraphs: [
            "Internal audits are a continuing requirement of most management systems. We carry them out or support your team in doing so, providing an objective check that the system is working and picking up issues while they are still small.",
            "Findings feed directly into improvement actions, so each audit leaves the business in better shape than the last.",
          ],
        },
        {
          heading: "Compliance requirements",
          paragraphs: [
            "Standards and schemes are reviewed and updated from time to time, and those changes can affect what you are required to do. We monitor the requirements relevant to you and let you know when something changes that needs action.",
          ],
        },
        {
          heading: "Management systems",
          paragraphs: [
            "The documents, records, audits and reviews that keep a standard in force are all part of your management system. Ongoing support means that system is actively maintained rather than left to drift between assessments.",
            "We help you run the management reviews, track corrective actions and keep the system performing, so it remains a working part of the business.",
          ],
        },
        {
          heading: "How Riskwood works with you",
          paragraphs: [
            "Support is shaped around your business and the accreditations you hold. Some clients want us to take on the majority of the routine work; others prefer us to advise while their team leads. We agree the right balance with you.",
            "If you want the full routine handled end to end, our managed accreditation service is the natural next step — you can read more about it on our Managed Accreditations page.",
          ],
        },
      ]}
      faqs={[
        {
          q: "How is this different from your managed accreditation service?",
          a: "Ongoing compliance support is the continuing help we provide with renewals, documentation, audits and management systems. Managed accreditations is our more complete service where we take on the day-to-day running of that work for you. The two overlap closely, and we will recommend whichever suits your situation.",
        },
        {
          q: "Can we use this support for more than one standard?",
          a: "Yes. We support businesses across multiple ISO standards and accreditations, coordinating the work so the different requirements and cycles fit together.",
        },
        {
          q: "Does ongoing support guarantee we stay compliant?",
          a: "No service can guarantee an assessment outcome — that decision belongs to the independent certification or accreditation body. Ongoing support keeps your obligations managed and your evidence ready, which is the most reliable way to avoid problems.",
        },
        {
          q: "Do we have to commit to a long contract?",
          a: "The right arrangement depends on the accreditations you hold and what you need. We agree the scope and the terms with you before starting.",
        },
      ]}
      related={[
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "Internal Audits", href: "/iso-internal-audits" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "CHAS Accreditation", href: "/chas-accreditation" },
      ]}
      cta={{
        heading: "Keep your compliance on track",
        text: "Talk to us about continuing support — renewals, documentation, internal audits and management systems, all looked after.",
      }}
    />
  );
}
