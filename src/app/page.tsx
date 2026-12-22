"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  BookOpen,
  HardHat,
  Plus,
  Minus,
  Building2,
  FileCheck,
  BadgeCheck,
  Clock,
  Users,
  Layers,
  CalendarDays,
  MapPin,
  RefreshCw,
  Laptop,
} from "lucide-react";

export const dynamic = "force-static";

const heroFeatures = [
  { icon: Clock, label: "Save Time\n& Reduce Admin" },
  { icon: Layers, label: "Expert\nGuidance" },
  { icon: ShieldCheck, label: "Ongoing\nCompliance Support" },
];

const mainServices = [
  {
    title: "ISO Certification",
    description:
      "Achieve internationally recognised ISO standards with expert guidance and full support.",
    href: "/iso-9001-consultants",
    icon: ShieldCheck,
    image: "/card-iso.webp",
    linkLabel: "Explore ISO Services",
  },
  {
    title: "Contractor Accreditations",
    description:
      "Get accredited with CHAS, SafeContractor, Constructionline and more to qualify for more work.",
    href: "/chas-accreditation",
    icon: HardHat,
    image: "/card-contractor.webp",
    linkLabel: "Explore Accreditations",
  },
  {
    title: "Managed Accreditations",
    description:
      "We manage and renew your accreditations for a fixed monthly fee, from just \u00a320/month.",
    href: "/managed-accreditations",
    icon: Layers,
    image: "/card-managed.webp",
    badge: "From \u00a320/month",
    linkLabel: "Find Out More",
  },
  {
    title: "Compliance Support",
    description:
      "Ongoing audits, documentation and practical support to keep your certifications up to date and your business compliant.",
    href: "/ongoing-compliance-support",
    icon: FileCheck,
    image: "/card-compliance.webp",
    linkLabel: "Explore Support",
  },
];

const stats = [
  { icon: Users, title: "25+", desc: "Years' trade experience" },
  { icon: MapPin, title: "UK-wide", desc: "Support for businesses across the UK" },
  { icon: BadgeCheck, title: "Multiple", desc: "Accreditation services in one place" },
  { icon: RefreshCw, title: "Ongoing", desc: "Long-term compliance support" },
];

const whyPoints = [
  "Clear, straightforward processes",
  "Reduce paperwork and save time",
  "Expert support from an experienced team",
  "Help meet client and contractor requirements",
  "Ongoing assistance to keep you compliant",
];

const isoStandards = [
  {
    code: "ISO 9001",
    title: "Quality Management",
    description: "Win more tenders and improve consistency with a certified quality management system.",
    href: "/iso-9001-consultants",
    icon: BadgeCheck,
  },
  {
    code: "ISO 14001",
    title: "Environmental Management",
    description: "Demonstrate environmental responsibility and meet client requirements.",
    href: "/iso-14001-consultants",
    icon: BookOpen,
  },
  {
    code: "ISO 45001",
    title: "Health & Safety Management",
    description: "Show health and safety competence to principal contractors and major brands.",
    href: "/iso-45001-consultants",
    icon: HardHat,
  },
  {
    code: "ISO 27001",
    title: "Information Security",
    description: "Protect information and build confidence with a formal security management system.",
    href: "/iso-27001-consultants",
    icon: ShieldCheck,
  },
];

const contractorAccreditations = [
  {
    title: "CHAS",
    description: "A widely used health and safety pre-qualification scheme for UK contractors.",
    href: "/chas-accreditation",
  },
  {
    title: "SafeContractor",
    description: "An accreditation that lets you demonstrate your health and safety commitment.",
    href: "/safecontractor-accreditation",
  },
  {
    title: "Constructionline",
    description: "A common route to being found and pre-qualified by UK buyers.",
    href: "/constructionline-accreditation",
  },
  {
    title: "Constructionline Gold",
    description: "An enhanced level covering additional areas such as environmental and quality management.",
    href: "/constructionline-gold",
  },
];

const industries = [
  { title: "Construction", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80", href: "/iso-certification-construction" },
  { title: "Electrical Contractors", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80", href: "/iso-certification-electrical-contractors" },
  { title: "Manufacturing", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80", href: "/iso-certification-manufacturing" },
  { title: "Facilities Management", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", href: "/iso-certification-facilities-management" },
  { title: "Logistics", image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80", href: "/iso-certification-logistics" },
  { title: "Technology", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", href: "/iso-certification-technology" },
];

const howItWorks = [
  { icon: Building2, title: "1. Tell us what your business needs", desc: "Share your goals, sector and any accreditations you already hold. We help you understand what may be required." },
  { icon: FileCheck, title: "2. We help prepare the requirements", desc: "We build the documentation and systems around your business and get you ready for assessment." },
  { icon: Clock, title: "3. We support you through the process", desc: "We guide you through the assessment and provide ongoing support to keep you compliant." },
];

const faqs = [
  {
    question: "How long does it typically take to achieve ISO certification?",
    answer:
      "It depends entirely on your business. The time needed is driven by the size and complexity of your organisation, the standard involved, how much of the required system is already in place and how quickly evidence can be gathered. Rather than quote a fixed figure, we map out a realistic timeline with you during the initial gap analysis once we understand your starting point.",
  },
  {
    question: "Do you guarantee certification?",
    answer: "No consultancy can guarantee a certification outcome, as the final decision always rests with an independent certification body. What we do provide is thorough preparation, structured internal audits and hands-on support so your business goes into the external assessment fully ready.",
  },
  {
    question: "Are you the certification body?",
    answer: "No, Riskwood is an independent consultancy. We act as your compliance partner to build and implement the required systems. Once ready, an independent UKAS-accredited body performs the final audit and issues your certificate.",
  },
  {
    question: "Do you provide templates or bespoke documentation?",
    answer: "We do not use generic templates. Every policy, procedure, and management system is bespoke and crafted specifically around your unique operational requirements and business objectives.",
  },
  {
    question: "What happens after we get certified?",
    answer: "Certification is just the beginning. Our ongoing support includes internal audits, management reviews, and compliance help to keep you on track through your annual surveillance audits.",
  },
];

const accreditationLogos = [
  { src: "/chas.png", alt: "CHAS accredited", href: "/chas-accreditation" },
  { src: "/safecontractor.png", alt: "SafeContractor approved contractor", href: "/safecontractor-accreditation" },
  { src: "/Constructionline-Gold-Logo.png", alt: "Constructionline Gold member", href: "/constructionline-gold" },
  { src: "/gassafe.png", alt: "Gas Safe registered", href: "/accreditations#directory" },
  { src: "/NICEIC-logo.png", alt: "NICEIC approved contractor", href: "/accreditations#directory" },
  { src: "/Avetta-Logo.webp", alt: "Avetta member", href: "/accreditations#directory" },
  { src: "/fors%20logo.jpeg", alt: "FORS accredited", href: "/accreditations#directory" },
  { src: "/cyber%20essentials.png", alt: "Cyber Essentials certified", href: "/solutions/cyber-essentials" },
  { src: "/iso9001.png", alt: "ISO 9001 certified", href: "/iso-9001-consultants" },
  { src: "/iso27001.webp", alt: "ISO 27001 certified", href: "/iso-27001-consultants" },
];

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col items-center w-full bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full bg-primary text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
          <Image
            src="/hero-construction.webp"
            alt="Two construction professionals in high-visibility clothing reviewing plans on a building site"
            fill
            className="object-cover object-center"
            loading="eager"
            fetchPriority="high"
            unoptimized
          />
        </div>
        {/* Dark scrim on mobile, diagonal navy panel on desktop */}
        <div className="absolute inset-0 bg-primary/85 md:hidden" />
        <div
          className="hidden md:block absolute inset-0 bg-primary"
          style={{ clipPath: "polygon(0 0, 64% 0, 54% 100%, 0 100%)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-14 md:pt-16 md:pb-24">
          <div className="max-w-xl lg:max-w-2xl">
            <h1 className="text-3xl md:text-5xl lg:text-[3.25rem] font-black leading-[1.12] mb-6 tracking-tight">
              Contractor Accreditation <span className="text-brand">Made Simple</span>
            </h1>

            <p className="text-sm md:text-base text-white/80 mb-8 max-w-lg leading-relaxed">
              Helping UK businesses achieve ISO certification, secure contractor accreditations
              and maintain compliance &mdash; without the paperwork headache.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:bg-brand-hover transition-all px-6 py-3.5 rounded-md text-sm font-bold"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white hover:bg-white/10 transition-all px-6 py-3.5 rounded-md text-sm font-bold"
              >
                <CalendarDays className="w-4 h-4" /> Book a Free Consultation
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-lg">
              {heroFeatures.map((feature) => (
                <div key={feature.label} className="flex items-start gap-2.5">
                  <feature.icon className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <span className="text-[11px] md:text-xs font-bold leading-tight whitespace-pre-line">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation logo strip */}
      <div className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="-mt-10 md:-mt-12 relative z-20 bg-white rounded-2xl shadow-xl border border-slate-100 px-6 md:px-10 py-7">
            <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-500 leading-snug text-center lg:text-left shrink-0">
                Supporting
                <br />
                UK Businesses
                <br />
                With
              </p>
              <span className="hidden lg:block w-px self-stretch bg-slate-200" />
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 lg:gap-x-10 flex-1">
                {accreditationLogos.map((logo) => (
                  <Link
                    key={logo.src}
                    href={logo.href}
                    aria-label={logo.alt}
                    title={logo.alt}
                    className="transition-opacity duration-200 hover:opacity-70"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="h-7 md:h-9 w-auto object-contain"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Services */}
      <section className="w-full px-6 py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-px w-10 bg-brand/40" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand">Our Services</p>
              <span className="h-px w-10 bg-brand/40" />
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-primary tracking-tight mb-4">
              End-to-End Accreditation Support
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From ISO certification to contractor accreditations and ongoing compliance, we provide
              practical, expert support tailored to your business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {mainServices.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative rounded-2xl overflow-hidden min-h-[23rem] flex flex-col justify-end p-7 shadow-lg ring-1 ring-slate-900/5 hover:ring-brand/40 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <Image
                  src={service.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/88 to-primary/35" />
                <div className="absolute inset-x-0 top-0 h-1 bg-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                {service.badge && (
                  <span className="absolute top-5 right-5 z-10 bg-brand text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg shadow-brand/30">
                    {service.badge}
                  </span>
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white mb-5 group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black text-white mb-2.5 leading-tight tracking-tight">{service.title}</h3>
                  <p className="text-[13px] text-white/75 leading-relaxed mb-5">{service.description}</p>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/90 group-hover:text-brand transition-colors">
                    {service.linkLabel}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="w-full px-6 py-14 md:py-16 bg-[#eef4fb]">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-[0_18px_40px_-24px_rgba(15,23,42,0.35)] ring-1 ring-slate-100 px-6 md:px-10 py-9 md:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.title} className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#eef4fb] flex items-center justify-center shrink-0">
                  <stat.icon className="w-6 h-6 text-brand" />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-black text-primary leading-tight">
                    {stat.title}
                  </div>
                  <div className="text-xs md:text-[13px] text-slate-500 leading-relaxed mt-1.5">{stat.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Riskwood */}
      <section className="w-full px-6 py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl">
            <Image
              src="/why-desk.webp"
              alt="A desk with a laptop, a notebook checklist and a coffee mug"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand mb-3">
              Why Choose Riskwood?
            </p>
            <h2 className="text-2xl md:text-4xl font-black text-primary tracking-tight mb-8 leading-tight">
              Practical Support That{" "}
              <span className="text-brand">Keeps Your Business Moving</span>
            </h2>
            <ul className="space-y-4 border-l-2 border-brand/20 pl-6">
              {whyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base text-slate-600 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Assessment CTA banner */}
      <section className="w-full px-6 pb-16 md:pb-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl bg-primary text-white px-8 py-8 md:px-12 md:py-10 relative overflow-hidden flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
            <div className="flex items-center gap-5 shrink-0">
              <Laptop className="w-9 h-9 text-brand shrink-0" />
              <h2 className="text-lg md:text-2xl font-black tracking-tight leading-tight">
                Not Sure Which Accreditation
                <br />
                Your Business Needs?
              </h2>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm lg:border-l lg:border-white/15 lg:pl-10">
              Tell us about your business and we&rsquo;ll help you understand the requirements and the
              best next steps.
            </p>
            <Link
              href="/calculator"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:bg-brand-hover transition-all px-6 py-3.5 rounded-md text-sm font-bold shrink-0 lg:ml-auto"
            >
              Get a Free Assessment <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ISO Certifications */}
      <section className="w-full px-6 py-16 bg-slate-50 border-y border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-2">ISO Certification</p>
            <h2 className="text-2xl md:text-3xl font-black text-primary tracking-tight">ISO Standards We Support</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {isoStandards.map((iso, idx) => (
              <motion.a
                key={idx}
                href={iso.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="group bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-accent/50 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-colors duration-300 shrink-0">
                    <iso.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-base font-black text-primary leading-none">{iso.code}</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">{iso.title}</div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-grow">{iso.description}</p>
                <div className="mt-auto flex items-center text-[10px] font-bold uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">
                  Learn More <ArrowRight className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contractor Accreditations */}
      <section className="w-full px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-2">Contractor Accreditations</p>
            <h2 className="text-2xl md:text-3xl font-black text-primary tracking-tight">Accreditations We Help You Achieve</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {contractorAccreditations.map((acc, idx) => (
              <motion.a
                key={idx}
                href={acc.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="group bg-slate-50 rounded-xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-accent/50 hover:bg-white transition-all duration-300 flex flex-col"
              >
                <h3 className="text-base font-bold text-primary group-hover:text-accent transition-colors mb-2">{acc.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-grow">{acc.description}</p>
                <div className="mt-auto flex items-center text-[10px] font-bold uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">
                  Learn More <ArrowRight className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="w-full py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-4">Industries We Support</p>
          </div>
        </div>

        <div className="relative w-full flex overflow-hidden group">
          <div className="flex animate-[marquee_40s_linear_infinite] group-hover:[animation-play-state:paused] w-max">
            {[...industries, ...industries].map((ind, idx) => (
              <a key={idx} href={ind.href} className="relative h-64 w-64 mx-1 rounded-xl overflow-hidden shrink-0 group/card">
                <Image src={ind.image} alt={ind.title} fill className="object-cover transition-transform duration-700 group-hover/card:scale-110" unoptimized />
                <div className="absolute inset-0 bg-primary/70 group-hover/card:bg-primary/50 transition-colors" />
                <div className="absolute inset-0 p-6 flex flex-col items-center justify-end text-center">
                  <ShieldCheck className="w-8 h-8 text-accent mb-4" />
                  <h4 className="text-white font-bold text-sm tracking-wide">{ind.title}</h4>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="w-full px-6 py-16 bg-slate-50 border-y border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-3">How It Works</p>
            <h2 className="text-2xl md:text-3xl font-black text-primary tracking-tight">A Simple Three-Step Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {howItWorks.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col items-start"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-5 shrink-0">
                  <step.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8 max-w-2xl mx-auto leading-relaxed">
            Final certification and accreditation decisions are always made by the relevant
            certification bodies and scheme providers.
          </p>
        </div>
      </section>

      {/* Managed Accreditation Promotion */}
      <section className="w-full px-6 py-16 md:py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="rounded-[2rem] bg-primary text-white relative overflow-hidden border border-white/10">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 p-8 md:p-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 mb-5">
                  <BadgeCheck className="w-3.5 h-3.5 text-accent" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white">Managed Accreditations</span>
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight mb-4 leading-tight">
                  Keep Your Accreditations Up to Date Without the Administrative Headache.
                </h2>
                <p className="text-white/70 text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                  Our managed service keeps the renewals, records and requirements that hold your
                  accreditations in place. We track your dates, keep your documentation current and
                  warn you about changes &mdash; so nothing falls due without warning.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Renewal dates planned in advance",
                    "Documentation kept current",
                    "Monitoring of changing requirements",
                    "Multiple accreditations coordinated",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="/managed-accreditations"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-white hover:bg-accent/90 transition-all px-6 py-3 rounded text-xs font-bold uppercase tracking-wider"
                >
                  Manage Your Accreditations <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">Starting from</p>
                  <div className="flex items-end justify-center gap-1 mb-3">
                    <span className="text-5xl md:text-6xl font-black text-white leading-none">£20</span>
                    <span className="text-lg font-bold text-white/60 mb-1">/month</span>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">
                    A starting price. The exact cost depends on which accreditations you maintain and
                    the size of your business, confirmed with you before any work begins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full px-6 py-20 bg-slate-50 border-t border-black/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-3">Common Questions</p>
            <h2 className="text-3xl md:text-4xl font-black text-primary tracking-tight mb-4">Frequently Asked Questions</h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Common questions about ISO certification and contractor accreditations, and how we support you at every stage.
            </p>
          </div>

          <div className="grid gap-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-2xl border transition-all duration-300 ${
                  openFaqIndex === idx
                    ? "border-accent/30 shadow-md shadow-accent/5"
                    : "border-black/5 hover:border-black/10 shadow-sm"
                }`}
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full py-5 px-6 flex items-center justify-between gap-4 text-left group"
                >
                  <span className={`text-base font-bold transition-colors ${
                    openFaqIndex === idx ? "text-accent" : "text-primary group-hover:text-accent"
                  }`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    openFaqIndex === idx
                      ? "bg-accent text-white"
                      : "bg-slate-50 text-slate-400 group-hover:bg-accent/10 group-hover:text-accent"
                  }`}>
                    {openFaqIndex === idx ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaqIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2">
                        <div className="w-full h-px bg-slate-100 mb-4" />
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
