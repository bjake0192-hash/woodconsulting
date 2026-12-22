import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "CHAS Accreditation Help UK | Application Support",
  description:
    "Need help with CHAS accreditation? Riskwood helps UK contractors prepare applications, organise documentation and manage accreditation requirements.",
  alternates: { canonical: "/chas-accreditation" },
  openGraph: {
    title: "CHAS Accreditation Help UK | Application Support",
    description:
      "Riskwood helps UK contractors prepare CHAS applications, organise documentation and manage accreditation requirements.",
    url: "https://riskwood.co.uk/chas-accreditation",
    type: "website",
  },
};

export default function CHASAccreditationPage() {
  return (
    <ServicePage
      eyebrow="Accreditation"
      title="CHAS Accreditation Support"
      intro="CHAS is one of the UK's best-known contractor accreditation schemes, used by clients to check that a business meets expected standards for health and safety and related compliance. Riskwood helps contractors prepare a complete, well-organised application and keep it in good standing."
      image="/svc-chas.webp"
      imageAlt="Construction site team reviewing health and safety arrangements"
      breadcrumbs={[{ label: "Services", href: "/accreditations" }, { label: "CHAS Accreditation" }]}
      sections={[
        {
          heading: "What is CHAS?",
          paragraphs: [
            "CHAS is a contractor accreditation scheme widely used across the UK as a way for clients and main contractors to assess whether a business meets expected standards when it comes to health and safety and related compliance matters.",
            "Being accredited with CHAS is often used as a shortcut during the pre-qualification stage of procurement. It gives buyers a recognisable signal that a supplier has been assessed against a set of published standards.",
            "CHAS is operated by an independent accreditation body. That body, not Riskwood, carries out the assessment and makes the final decision on whether accreditation is granted or renewed.",
          ],
        },
        {
          heading: "Who needs CHAS accreditation?",
          paragraphs: [
            "CHAS is most commonly pursued by businesses that carry out work on construction and maintenance sites, where clients want evidence of a managed approach to health and safety before awarding contracts.",
          ],
          bullets: [
            "Main and specialist contractors who bid for site-based work.",
            "Subcontractors asked to demonstrate compliance by a main contractor.",
            "Maintenance, facilities and trade businesses working for larger clients.",
            "Smaller firms who find CHAS a useful, recognisable way to answer pre-qualification questions.",
          ],
        },
        {
          heading: "Why contractors obtain CHAS",
          paragraphs: [
            "Many clients and main contractors ask for evidence of accreditation as part of their tendering or supplier onboarding process. Holding accreditation can make those conversations simpler and help you answer standard pre-qualification questions.",
            "It is worth being clear that accreditation does not guarantee that you will win work or be selected for a contract. It demonstrates that you meet the scheme's criteria, and it is one of several factors a client will consider.",
          ],
        },
        {
          heading: "What the application involves",
          paragraphs: [
            "Applying for CHAS typically means submitting information about your business, your health and safety arrangements and the way you manage risk. The scheme then assesses that information against its published criteria.",
            "The exact questions and evidence requested are set by the accreditation body and can be updated from time to time. It is always worth confirming the current requirements directly with the provider before you submit.",
          ],
        },
        {
          heading: "What documents may be required",
          paragraphs: [
            "The precise documentation depends on the scheme's current criteria and on the nature of your work. Common items that applicants are asked about include:",
          ],
          bullets: [
            "A current health and safety policy.",
            "Relevant risk assessments and method statements.",
            "Records of training, competence and relevant qualifications.",
            "Accident, incident and near-miss reporting arrangements.",
            "Evidence of insurance cover where applicable.",
          ],
        },
        {
          heading: "Health and safety requirements",
          paragraphs: [
            "At its heart, CHAS is a way of demonstrating that you take health and safety seriously and that you can show evidence of it. In practice this means having sensible arrangements in place and records that back them up.",
            "We help you review what you already have, close obvious gaps and present your arrangements clearly. Because requirements can change, we always recommend confirming the current criteria with the accreditation provider.",
          ],
        },
        {
          heading: "Common application problems",
          paragraphs: [
            "A great many applications are delayed or queried simply because documents are out of date, incomplete or presented inconsistently rather than because the business is doing anything wrong. A little preparation goes a long way.",
          ],
          bullets: [
            "Health and safety policies that have not been reviewed recently.",
            "Risk assessments that do not reflect the work actually being carried out.",
            "Missing or expired training certificates.",
            "Inconsistent names and details across different documents.",
            "Submissions rushed through with little time to correct queries.",
          ],
        },
        {
          heading: "How Riskwood assists",
          paragraphs: [
            "Riskwood is an independent consultancy, not the accreditation body. We work with your team to get your information and documentation into shape before you apply, and to respond to any queries that come back.",
            "Our aim is a tidy, defensible application that reflects how you actually work — so the assessment is about your business, not about paperwork gaps.",
          ],
        },
        {
          heading: "Renewals and ongoing support",
          paragraphs: [
            "CHAS accreditation is typically renewed on a recurring cycle, so it is worth treating it as something to maintain rather than a one-off task. Diaries that slip are a common reason for last-minute scrambles.",
            "We offer managed accreditation and ongoing compliance support to keep your documentation current, track renewal dates and prepare your resubmission in good time.",
          ],
        },
      ]}
      faqs={[
        {
          q: "Do you guarantee that my CHAS application will be approved?",
          a: "No. CHAS is administered by an independent accreditation body, and that body alone decides whether accreditation is granted. We focus on thorough preparation so you can submit with confidence.",
        },
        {
          q: "Is CHAS mandatory?",
          a: "CHAS itself is not a legal requirement, but many clients and main contractors ask for evidence of accreditation during pre-qualification. Whether you need it depends on the work you are bidding for.",
        },
        {
          q: "How long does it take to get CHAS accredited?",
          a: "The timeframe varies with the size of your business, the completeness of your documents and the accreditation body's own processing times. We help you prepare efficiently, but the schedule is set by the provider.",
        },
        {
          q: "Do you provide the health and safety documents too?",
          a: "We help you organise, review and improve your existing documentation and identify gaps. We do not invent records — everything should genuinely reflect your operations.",
        },
      ]}
      related={[
        { label: "SafeContractor Accreditation", href: "/safecontractor-accreditation" },
        { label: "Constructionline Accreditation", href: "/constructionline-accreditation" },
        { label: "Managed Accreditations", href: "/managed-accreditations" },
        { label: "Compliance Documentation", href: "/compliance-documentation" },
        { label: "All Accreditations", href: "/accreditations" },
      ]}
      cta={{
        heading: "Preparing a CHAS application?",
        text: "Tell us where you are in the process and we'll help you pull your documentation together and get ready to submit.",
      }}
    />
  );
}
