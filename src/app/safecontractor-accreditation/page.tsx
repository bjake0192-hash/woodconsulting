import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "SafeContractor Accreditation Help | UK Application Support",
  description:
    "Get help preparing your SafeContractor accreditation application. Riskwood supports UK contractors with documentation and compliance requirements.",
  alternates: { canonical: "/safecontractor-accreditation" },
  openGraph: {
    title: "SafeContractor Accreditation Help | UK Application Support",
    description:
      "Riskwood supports UK contractors with SafeContractor documentation and compliance requirements.",
    url: "https://riskwood.co.uk/safecontractor-accreditation",
    type: "website",
  },
};

export default function SafeContractorAccreditationPage() {
  return (
    <ServicePage
      eyebrow="Accreditation"
      title="SafeContractor Accreditation Support"
      intro="SafeContractor is a health and safety assessment scheme used by many UK clients and main contractors to check that suppliers meet expected standards before they are engaged. Riskwood helps you prepare the evidence and documentation the assessment asks for."
      image="/svc-safecontractor.webp"
      imageAlt="Electrician wiring an electrical distribution board"
      breadcrumbs={[
        { label: "Services", href: "/accreditations" },
        { label: "SafeContractor Accreditation" },
      ]}
      sections={[
        {
          heading: "What is SafeContractor?",
          paragraphs: [
            "SafeContractor is a third-party health and safety assessment scheme. Businesses apply to demonstrate that they have appropriate health and safety arrangements in place, and the scheme assesses the evidence provided against its own criteria.",
            "It is used widely as a supplier pre-qualification tool. Clients and main contractors often recognise it as a sign that a contractor has had its health and safety approach independently reviewed.",
            "SafeContractor is run by an independent assessment provider. That provider, not Riskwood, carries out the assessment and decides whether accreditation is awarded.",
          ],
        },
        {
          heading: "Who typically needs SafeContractor?",
          paragraphs: [
            "SafeContractor is most often sought by businesses whose clients or main contractors require it as a condition of working together.",
          ],
          bullets: [
            "Trade and specialist contractors working on client sites.",
            "Facilities, maintenance and grounds businesses serving larger organisations.",
            "Subcontractors asked to show accreditation by a main contractor.",
            "Firms bidding for frameworks or repeat contracts that value pre-qualified suppliers.",
          ],
        },
        {
          heading: "The assessment process",
          paragraphs: [
            "The process usually starts with a registration and a questionnaire or set of questions about how you manage health and safety. You then supply supporting evidence, and the scheme reviews it.",
            "The assessor may ask for clarification or for further documents before reaching a decision. The exact steps and any fees are set by the assessment provider and can change, so it is worth confirming current details with them directly.",
          ],
        },
        {
          heading: "Documentation and health and safety evidence",
          paragraphs: [
            "SafeContractor is essentially an evidence exercise. The scheme needs to see that your health and safety arrangements exist and are being used, so records and documents should be current and consistent.",
            "Depending on the scheme's current criteria and your type of work, you may be asked to provide items such as:",
          ],
          bullets: [
            "A current, signed health and safety policy.",
            "Risk assessments and method statements relevant to your work.",
            "Evidence of health and safety training and competence.",
            "Accident and incident reporting procedures and records.",
            "Documentation covering competency, insurance and relevant qualifications.",
          ],
        },
        {
          heading: "How Riskwood assists with preparation",
          paragraphs: [
            "We are an independent consultancy rather than the assessment provider. We help you take stock of what you already have, identify gaps and present your information clearly before it goes to the assessor.",
            "That might mean reviewing and updating policies, tightening up record-keeping, or simply helping you organise a submission so it is straightforward for the assessor to review.",
          ],
        },
        {
          heading: "Renewals",
          paragraphs: [
            "Accreditation is renewed on a recurring cycle rather than being a single event. Keeping your documents and records current between renewals makes each reapplication far less stressful.",
            "We help you track renewal dates and prepare your updated evidence in good time, so nothing lapses because it was forgotten.",
          ],
        },
        {
          heading: "Ongoing support",
          paragraphs: [
            "Health and safety arrangements need to keep pace with the work you do. As a business changes — taking on new types of job, growing its team or expanding its premises — its documentation often needs to change with it.",
            "Our ongoing compliance and managed accreditation packages are designed to keep everything maintained after the initial assessment, ready for both renewals and client requests.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Can you guarantee SafeContractor approval?",
          a: "No. SafeContractor is assessed by an independent provider, and only that provider decides the outcome. We prepare your evidence thoroughly, but the accreditation decision is theirs.",
        },
        {
          q: "Do I already need health and safety documents to apply?",
          a: "Most applicants will need at least a health and safety policy and some form of risk assessment. We help you review what you have and fill in the gaps before you submit.",
        },
        {
          q: "Which is better, SafeContractor or CHAS?",
          a: "Neither is universally 'better'. The right scheme depends on what your clients and main contractors ask for. Some businesses hold more than one to satisfy different buyers.",
        },
        {
          q: "Do you work with small businesses?",
          a: "Yes. SafeContractor is used by sole traders and small firms as well as larger contractors, and we tailor our support to the size and nature of your business.",
        },
      ]}
      related={[
        { label: "CHAS Accreditation", href: "/chas-accreditation" },
        { label: "Constructionline Accreditation", href: "/constructionline-accreditation" },
        { label: "Ongoing Compliance Support", href: "/ongoing-compliance-support" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "All Accreditations", href: "/accreditations" },
      ]}
      cta={{
        heading: "Need help with SafeContractor?",
        text: "Share a little about your business and we'll help you understand what the assessment expects and how to get your evidence ready.",
      }}
    />
  );
}
