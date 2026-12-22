import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "ISO Internal Audits UK | Compliance Audit Support",
  description:
    "Independent internal audits for ISO and other management systems. Riskwood helps UK businesses check readiness and stay compliant between certification audits.",
  alternates: { canonical: "/iso-internal-audits" },
  openGraph: {
    title: "ISO Internal Audits UK | Compliance Audit Support",
    description:
      "Internal audit support for ISO and other management systems, helping UK businesses stay compliant between certification audits.",
    url: "https://riskwood.co.uk/iso-internal-audits",
    type: "website",
  },
};

export default function ISOInternalAuditsPage() {
  return (
    <ServicePage
      eyebrow="Audit Support"
      title="ISO Internal Audits"
      intro="An internal audit is a health check of your management system carried out from the inside. Riskwood provides independent internal audits so you can find and fix issues before an external assessor ever sees them."
      image="/svc-internal-audits.webp"
      imageAlt="Auditor reviewing notes and documentation"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "Internal Audits" }]}
      sections={[
        {
          heading: "What is an internal audit?",
          paragraphs: [
            "An internal audit is a planned, structured review of your management system against the requirements of the standard you follow. Rather than looking only at whether documents exist, it checks whether the system is actually being used and whether it is achieving what it is supposed to.",
            "The audit is carried out by someone who is not responsible for the area being reviewed, which is what makes it objective. Many businesses find that using an independent party for this step gives a clearer, more honest picture than auditing their own work.",
          ],
        },
        {
          heading: "Why businesses need internal audits",
          paragraphs: [
            "Internal audits are a requirement of most recognised management system standards. They are also one of the most practical tools a business has for improving how it operates.",
            "A good internal audit surfaces problems early, when they are still small and cheap to fix. It produces evidence that your system is under control, and it gives management the information needed to make sensible decisions about the business.",
          ],
          bullets: [
            "To satisfy a requirement of the standard you are certified to.",
            "To find non-conformities before an external assessor does.",
            "To confirm that processes are being followed in practice.",
            "To provide management with an objective view of how the system is working.",
          ],
        },
        {
          heading: "How often are internal audits needed?",
          paragraphs: [
            "Most standards require internal audits to be carried out at planned intervals, and expect the business to decide how often that should be based on the size of the organisation, how the system performs and the risks involved.",
            "Rather than applying a fixed rule, we help you design an audit schedule that fits your business — one that is frequent enough to keep the system healthy without becoming an unnecessary burden.",
          ],
        },
        {
          heading: "What an internal audit involves",
          paragraphs: [
            "Every audit is planned in advance so everyone knows what is being reviewed and when. The audit itself is a conversation as much as an inspection: we look at records, observe how work is done and talk to the people who carry it out.",
          ],
          bullets: [
            "Agreeing the scope, criteria and schedule of the audit.",
            "Reviewing documentation and the records that support it.",
            "Speaking with staff and observing processes in practice.",
            "Recording findings, including any non-conformities or observations.",
            "Reporting results clearly to management.",
          ],
        },
        {
          heading: "How Riskwood supports the internal audit process",
          paragraphs: [
            "We can carry out the internal audit on your behalf as an independent auditor, or work alongside your team to help them run audits with the right approach and paperwork. Either way, the goal is the same: a thorough, credible audit that stands up to external scrutiny.",
            "We bring an understanding of the standard's requirements and a practical view of how businesses actually operate, so findings are useful rather than purely theoretical.",
          ],
        },
        {
          heading: "What happens after an internal audit",
          paragraphs: [
            "The audit report is only the start. The real value comes from what you do with it. Where findings are raised, we help you understand what is required and put a corrective action plan in place.",
            "Follow-up is built in, so actions are completed and given a chance to work. Those records also form part of the evidence an external assessor will want to see.",
          ],
          bullets: [
            "A clear report of findings, with no jargon.",
            "Agreed corrective actions and who is responsible for them.",
            "Support in closing out actions effectively.",
            "Records that demonstrate the system is being improved.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Can the same person who runs the process carry out the audit?",
          a: "Internal audits should be conducted by someone who is not directly responsible for the activity being audited, so the result is objective. Where you do not have an independent person available, using an external auditor is a practical solution.",
        },
        {
          q: "How often should internal audits take place?",
          a: "Most standards require audits at planned intervals but leave the frequency to the organisation. We help you set a schedule that reflects the size, complexity and performance of your business.",
        },
        {
          q: "Do you audit against standards other than ISO?",
          a: "Yes. We audit ISO management systems and other accreditation or scheme requirements. Tell us which standard applies to you and we will work to it.",
        },
        {
          q: "What if you find problems?",
          a: "That is the purpose of an internal audit. Findings are reported clearly, and we help you put corrective actions in place so issues are resolved before an external assessment.",
        },
      ]}
      related={[
        { label: "ISO 9001 Consultants", href: "/iso-9001-consultants" },
        { label: "ISO 14001 Consultants", href: "/iso-14001-consultants" },
        { label: "ISO 27001 Consultants", href: "/iso-27001-consultants" },
        { label: "Compliance Gap Analysis", href: "/compliance-gap-analysis" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
      ]}
      cta={{
        heading: "Make your next internal audit count",
        text: "Tell us about your management system and we'll explain how an independent internal audit can keep you ready between certification audits.",
      }}
    />
  );
}
