"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, ArrowLeft, ShieldCheck, Building2, Users, BadgeCheck, Clock, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export const dynamic = "force-static";

const questions = [
  {
    id: "industry",
    question: "What industry does your business operate in?",
    options: [
      "Construction",
      "Electrical Contractors",
      "Manufacturing",
      "Facilities Management",
      "Logistics",
      "Technology / IT",
      "Other",
    ],
  },
  {
    id: "employees",
    question: "How many employees do you have?",
    options: ["1–9", "10–49", "50–249", "250+"],
  },
  {
    id: "iso",
    question: "Do you currently hold any ISO certifications?",
    options: ["Yes", "No", "Not sure"],
  },
  {
    id: "contractor",
    question: "Do you currently hold any contractor accreditations?",
    options: ["Yes", "No", "Not sure"],
  },
  {
    id: "requested",
    question: "Have you been asked to obtain a particular accreditation?",
    options: ["Yes", "No", "Not sure"],
  },
  {
    id: "timescale",
    question: "When do you need it?",
    options: ["As soon as possible", "Within 3 months", "Within 6 months", "Just exploring options"],
  },
];

const questionMeta = [
  { icon: Building2, hint: "This helps us tailor our advice to your sector." },
  { icon: Users, hint: "Standard requirements can vary with the size of your business." },
  { icon: BadgeCheck, hint: "Let us know what you already hold, if anything." },
  { icon: ShieldCheck, hint: "For example CHAS, SafeContractor or Constructionline." },
  { icon: CheckCircle2, hint: "For instance, a client or tender that has asked for one." },
  { icon: Clock, hint: "There is no wrong answer — this simply helps us prioritise." },
];

const initialDetails = { name: "", company: "", email: "", phone: "", notes: "" };

export default function CalculatorPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [details, setDetails] = useState(initialDetails);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    const currentQuestionId = questions[step].id;
    setAnswers((prev) => ({ ...prev, [currentQuestionId]: option }));
    if (step < questions.length - 1) {
      setTimeout(() => setStep((prev) => prev + 1), 250);
    } else {
      setTimeout(() => setStep(questions.length), 250);
    }
  };

  const buildMessage = () => {
    const lines = [
      "Accreditation assessment tool submission.",
      "",
      "Answers:",
      `1. Industry: ${answers.industry ?? "Not answered"}`,
      `2. Employees: ${answers.employees ?? "Not answered"}`,
      `3. Current ISO certifications: ${answers.iso ?? "Not answered"}`,
      `4. Current contractor accreditations: ${answers.contractor ?? "Not answered"}`,
      `5. Asked to obtain a particular accreditation: ${answers.requested ?? "Not answered"}`,
      `6. Timescale: ${answers.timescale ?? "Not answered"}`,
    ];
    if (details.notes.trim()) {
      lines.push("", "Additional information:", details.notes.trim());
    }
    return lines.join("\n");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: details.name,
          company: details.company,
          email: details.email,
          phone: details.phone,
          industry: answers.industry,
          service: "Accreditation assessment enquiry",
          message: buildMessage(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again or email us directly.");
        return;
      }

      trackEvent("generate_lead", { form: "assessment", industry: answers.industry });
      trackEvent("assessment_complete", { industry: answers.industry, timescale: answers.timescale });
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = (step / questions.length) * 100;
  const currentMeta = step < questions.length ? questionMeta[step] : null;

  return (
    <div className="min-h-[calc(100vh-7.5rem)] flex flex-col items-center px-6 pt-8 md:pt-12 pb-20 relative bg-slate-50 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 text-left lg:sticky lg:top-32">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Accreditation Assessment</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-primary tracking-tight leading-tight">
              What Accreditation <br className="hidden lg:block" />Does Your Business Need?
            </h1>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-md">
              Answer a few quick questions so we can understand your business. This tool does not tell you
              what is legally required — requirements vary by contract, client and sector. Riskwood will
              review your answers and help assess your business&rsquo;s requirements.
            </p>
          </div>

          <div className="hidden lg:flex flex-col gap-4 pt-8 border-t border-slate-200">
            {[
              "Takes less than 2 minutes",
              "Tailored to your industry",
              "Reviewed by a Riskwood consultant",
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 w-full max-w-xl mx-auto lg:mx-0">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm text-center"
              >
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-5 border border-green-100">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-primary mb-3">Thank you, {details.name || "there"}</h2>
                <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-md mx-auto">
                  Your details have been received. Riskwood can help assess your business&rsquo;s requirements —
                  a member of the team will review your answers and get back to you.
                </p>
              </motion.div>
            ) : step < questions.length ? (
              <motion.div
                key={`question-${step}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full"
              >
                <div className="bg-white rounded-xl p-6 md:p-8 border border-slate-200 shadow-sm">
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Step {step + 1} of {questions.length}</span>
                      <span className="text-xs font-bold text-accent">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-100 rounded-full relative overflow-hidden">
                      <motion.div
                        className="h-full bg-accent absolute top-0 left-0 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                      />
                    </div>
                  </div>

                  <h2 className="text-xl md:text-2xl font-bold mb-2 text-primary leading-tight">
                    {questions[step].question}
                  </h2>
                  {currentMeta && (
                    <p className="text-xs text-slate-400 mb-6 flex items-center gap-1.5">
                      <currentMeta.icon className="w-3.5 h-3.5" />
                      {currentMeta.hint}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-3">
                    {questions[step].options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelect(option)}
                        className={`w-full text-left p-4 rounded-lg border transition-all duration-200 font-medium text-sm group ${
                          answers[questions[step].id] === option
                            ? "bg-slate-50 border-primary text-primary shadow-sm"
                            : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600 hover:text-primary"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span>{option}</span>
                          <div className={`w-4 h-4 rounded-full border transition-all flex items-center justify-center ${
                            answers[questions[step].id] === option
                              ? "border-primary bg-primary"
                              : "border-slate-300 bg-white group-hover:border-slate-400"
                          }`}>
                            {answers[questions[step].id] === option && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {step > 0 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="mt-8 text-xs text-slate-500 hover:text-primary transition-colors font-medium flex items-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full"
              >
                <div className="bg-white rounded-xl p-6 md:p-8 border border-slate-200 shadow-sm">
                  <div className="text-left mb-6">
                    <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center mb-4 border border-slate-200">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold mb-2 text-primary">Almost done</h2>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Add your details and Riskwood can help assess your business&rsquo;s requirements.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="block text-xs font-bold text-slate-700">Name *</label>
                        <input
                          id="name"
                          required
                          type="text"
                          value={details.name}
                          onChange={(e) => setDetails({ ...details, name: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-md px-3 py-2.5 text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder:text-slate-400"
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="company" className="block text-xs font-bold text-slate-700">Company *</label>
                        <input
                          id="company"
                          required
                          type="text"
                          value={details.company}
                          onChange={(e) => setDetails({ ...details, company: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-md px-3 py-2.5 text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder:text-slate-400"
                          placeholder="Company Ltd"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="block text-xs font-bold text-slate-700">Email *</label>
                        <input
                          id="email"
                          required
                          type="email"
                          value={details.email}
                          onChange={(e) => setDetails({ ...details, email: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-md px-3 py-2.5 text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder:text-slate-400"
                          placeholder="jane@company.co.uk"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="block text-xs font-bold text-slate-700">Telephone *</label>
                        <input
                          id="phone"
                          required
                          type="tel"
                          value={details.phone}
                          onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-md px-3 py-2.5 text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder:text-slate-400"
                          placeholder="07123 456789"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="notes" className="block text-xs font-bold text-slate-700">Additional information</label>
                      <textarea
                        id="notes"
                        value={details.notes}
                        onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-md px-3 py-2.5 text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder:text-slate-400 min-h-[100px] resize-none"
                        placeholder="If you've been asked for a specific accreditation, let us know which. Anything else we should know?"
                      />
                    </div>

                    {error && (
                      <div className="flex items-start gap-2 text-xs text-red-600 bg-red-50 border border-red-100 rounded-md p-3">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{error}</span>
                      </div>
                    )}

                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      We&rsquo;ll only use your details to respond to this enquiry. We won&rsquo;t add you to any
                      mailing list. See our{" "}
                      <a href="/legal/privacy-policy" className="underline hover:text-slate-600">privacy policy</a>.
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-white hover:bg-primary/90 transition-colors px-6 py-3 rounded-md text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>Submit Request <Send className="w-4 h-4" /></>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(questions.length - 1)}
                      className="w-full text-xs text-slate-500 hover:text-primary transition-colors font-medium flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back to questions
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
