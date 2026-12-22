"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, MapPin, Send, CheckCircle2, ChevronRight, AlertCircle, PhoneCall } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

const industries = [
  "Construction",
  "Electrical Contractors",
  "Facilities Management",
  "Manufacturing",
  "Logistics",
  "Technology",
  "Other",
];

const services = [
  "ISO 9001",
  "ISO 14001",
  "ISO 45001",
  "ISO 27001",
  "CHAS Accreditation",
  "SafeContractor",
  "Constructionline",
  "Constructionline Gold",
  "Managed Accreditations",
  "Internal Audits",
  "Not sure / other",
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      company: String(formData.get("company") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      industry: String(formData.get("industry") || ""),
      service: String(formData.get("service") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(result.error || "Sorry, something went wrong. Please email us directly.");
        return;
      }
      trackEvent("generate_lead", { form: "contact", service: payload.service, industry: payload.industry });
      setSubmitted(true);
    } catch {
      setError("Sorry, something went wrong. Please email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-7.5rem)] pt-8 md:pt-12 pb-20 px-6 relative bg-slate-50 overflow-hidden">
      {/* Premium Corporate Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(7,30,70,0.03),transparent_40%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-black mb-4 text-primary uppercase leading-tight">
            LET&apos;S TALK ABOUT <br /><span className="text-accent italic">YOUR ACCREDITATION</span>
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Tell us what your business needs and we&apos;ll help you understand the
            requirements and the support available.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-black mb-4 text-primary uppercase">Get in touch</h2>
              <p className="text-slate-500 mb-8 leading-relaxed text-sm md:text-base">
                Whether you need a full gap analysis, or just have a few questions 
                about which standard is right for your business, we&apos;re here to help.
              </p>
              
              <div className="w-full h-40 md:h-48 relative mb-8 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80" 
                  alt="Compliance consultancy meeting" 
                  fill 
                  className="object-cover hover:scale-105 transition-transform duration-1000" 
                  unoptimized 
                />
              </div>
            </div>

            <div className="space-y-6">
              {[
                { icon: PhoneCall, label: "Call us", value: siteConfig.phone, href: `tel:${siteConfig.phoneHref}` },
                { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                {
                  icon: MapPin,
                  label: "Address",
                  value: `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region}, ${siteConfig.address.postcode}`,
                  href: "#",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 border border-slate-200 shadow-sm group-hover:border-accent/30 transition-all duration-300">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">{item.label}</h3>
                    <a
                      href={item.href}
                      onClick={item.label === "Email" ? () => trackEvent("email_click", { location: "contact" }) : undefined}
                      className="text-base font-bold text-primary hover:text-accent transition-colors"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 shadow-xl shadow-black/5 p-6 md:p-8 rounded-2xl w-full"
          >
            {submitted ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-black mb-3 text-primary uppercase">Enquiry Received</h3>
                <p className="text-slate-500 mb-8 text-sm leading-relaxed max-w-xs mx-auto">
                  Thank you. A member of the team will review your details and get back to you.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-[10px] font-black uppercase tracking-widest text-accent hover:text-primary transition-colors flex items-center gap-2 mx-auto group"
                >
                  <div className="w-6 h-[2px] bg-slate-200 group-hover:bg-accent group-hover:w-8 transition-all rounded-full" />
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-[10px] font-black text-accent uppercase tracking-widest">Name</label>
                    <input id="name" name="name" required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-bold placeholder:text-slate-400 text-sm" placeholder="Jane Doe" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="block text-[10px] font-black text-accent uppercase tracking-widest">Company</label>
                    <input id="company" name="company" type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-bold placeholder:text-slate-400 text-sm" placeholder="Company name" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-[10px] font-black text-accent uppercase tracking-widest">Email</label>
                    <input id="email" name="email" required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-bold placeholder:text-slate-400 text-sm" placeholder="jane@company.co.uk" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-[10px] font-black text-accent uppercase tracking-widest">Telephone</label>
                    <input id="phone" name="phone" type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-bold placeholder:text-slate-400 text-sm" placeholder="01234 567 890" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="industry" className="block text-[10px] font-black text-accent uppercase tracking-widest">Industry</label>
                    <div className="relative">
                      <select id="industry" name="industry" defaultValue="" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-bold appearance-none cursor-pointer text-sm">
                        <option value="" disabled>Select an industry...</option>
                        {industries.map((i) => (
                          <option key={i} value={i}>{i}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="block text-[10px] font-black text-accent uppercase tracking-widest">Service required</label>
                    <div className="relative">
                      <select id="service" name="service" defaultValue="" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-bold appearance-none cursor-pointer text-sm">
                        <option value="" disabled>Select a service...</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block text-[10px] font-black text-accent uppercase tracking-widest">Additional information</label>
                  <textarea id="message" name="message" required rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-bold resize-none placeholder:text-slate-400 text-sm" placeholder="Tell us about your business and what you need..."></textarea>
                </div>

                {error && (
                  <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  We&apos;ll only use your details to respond to your enquiry. See our{" "}
                  <a href="/legal/privacy-policy" className="text-accent hover:underline">privacy policy</a>.
                </p>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="kairo-button w-full py-3 text-xs justify-center shadow-md shadow-accent/20"
                >
                  {isSubmitting ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Send Enquiry <Send className="w-4 h-4 ml-1" /></>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
