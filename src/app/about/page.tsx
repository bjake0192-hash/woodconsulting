import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Users,
  MapPin,
  Layers,
  ShieldCheck,
  Flag,
  Lightbulb,
  TrendingUp,
  Target,
  Handshake,
  Award,
  ClipboardCheck,
  Settings,
  RefreshCw,
} from "lucide-react";

export const dynamic = "force-static";

const stats = [
  { icon: Users, value: "25+", label: "Years' Trade Experience" },
  { icon: MapPin, value: "UK-wide", label: "Client Support" },
  { icon: Layers, value: "End-to-End", label: "Accreditation Support" },
  { icon: ShieldCheck, value: "Ongoing", label: "Compliance Management" },
];

const journey = [
  {
    icon: Flag,
    title: "The Problem with Templates",
    desc: "We saw an industry flooded with generic templates and tick-box processes that didn't improve how businesses actually operate.",
  },
  {
    icon: Lightbulb,
    title: "Our Vision for Excellence",
    desc: "To provide expert, practical support that not only helps businesses achieve certification, but also improves the way they work.",
  },
  {
    icon: TrendingUp,
    title: "The Reality Today",
    desc: "Today, we support businesses across the UK with ISO certification, contractor accreditations and ongoing compliance \u2014 helping them meet requirements, win work and operate with confidence.",
  },
];

const philosophy = [
  { icon: Target, title: "Practical", desc: "Focused on what actually works for your business." },
  { icon: Handshake, title: "Supportive", desc: "A hands-on team that's with you throughout." },
  { icon: Award, title: "Results Driven", desc: "Helping you meet requirements, win work and stay compliant." },
];

const approach = [
  { icon: ClipboardCheck, title: "Understand", desc: "We learn about your business, requirements and goals." },
  { icon: Settings, title: "Prepare", desc: "We build the right documentation and management systems for you." },
  { icon: Users, title: "Support", desc: "We guide you through the assessment and accreditation process." },
  { icon: RefreshCw, title: "Maintain", desc: "We provide ongoing support to keep your certifications up to date." },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center w-full bg-background min-h-screen">
      {/* Hero */}
      <section className="relative w-full bg-primary text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
          <img
            src="/about-hero.webp"
            alt="A white safety helmet resting on architectural drawings in an office"
            className="w-full h-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-primary/85 md:hidden" />
        <div
          className="hidden md:block absolute inset-0 bg-primary"
          style={{ clipPath: "polygon(0 0, 62% 0, 52% 100%, 0 100%)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-40 md:pt-16 md:pb-48">
          <div className="max-w-xl lg:max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-brand" />
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/90">
                About Riskwood
              </p>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-[3.25rem] font-black leading-[1.1] tracking-tight mb-6">
              Compliance, <br />
              Without the{" "}
              <span className="relative inline-block text-brand">
                Complexity.
                <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-brand" />
              </span>
            </h1>

            <p className="text-sm md:text-base text-white/75 mb-9 max-w-lg leading-relaxed">
              We&rsquo;re a UK consultancy that helps businesses achieve ISO certification, secure
              contractor accreditations and maintain ongoing compliance &mdash; with clear, practical
              and reliable support.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:bg-brand-hover transition-all px-6 py-3.5 rounded-md text-sm font-bold"
              >
                Get in Touch <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white hover:bg-white/10 transition-all px-6 py-3.5 rounded-md text-sm font-bold"
              >
                <CalendarDays className="w-4 h-4" /> Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Floating stats bar */}
      <div className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="-mt-16 md:-mt-20 relative z-20 bg-white rounded-2xl shadow-xl border border-slate-100 px-6 md:px-10 py-7">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-4">
                  <stat.icon className="w-8 h-8 text-brand shrink-0" />
                  <div>
                    <div className="text-lg md:text-xl font-black text-primary leading-none">
                      {stat.value}
                    </div>
                    <div className="text-[11px] md:text-xs text-slate-500 leading-snug mt-1.5">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Our Journey */}
      <section className="w-full px-6 py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-brand" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand">
                Our Journey
              </p>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-primary tracking-tight mb-6 leading-tight">
              The Evolution of <span className="text-brand">Riskwood.</span>
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-md">
              Riskwood was founded to do things differently. After years of seeing businesses held back
              by complicated, template-driven consultancy, we built a practical, hands-on approach that
              focuses on real business outcomes.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-2 bottom-2 w-px bg-slate-200" aria-hidden />
            <div className="flex flex-col gap-6">
              {journey.map((item) => (
                <div key={item.title} className="relative pl-16 md:pl-20">
                  <div className="absolute left-0 top-1 w-12 h-12 rounded-full bg-brand text-white flex items-center justify-center shadow-lg shadow-brand/20">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="rounded-2xl bg-slate-50 border border-black/5 px-6 py-5 md:px-8 md:py-6">
                    <h3 className="text-base md:text-lg font-bold text-primary mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="w-full bg-accent text-white">
        <div className="max-w-7xl mx-auto px-6 py-14 md:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-brand" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand">
                Our Philosophy
              </p>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
              Practical Support That Delivers <span className="text-brand">Real Results.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0">
            {philosophy.map((item, idx) => (
              <div
                key={item.title}
                className={`sm:px-8 ${idx > 0 ? "sm:border-l sm:border-white/15" : ""} ${idx === 0 ? "sm:pl-0" : ""}`}
              >
                <item.icon className="w-7 h-7 text-brand mb-4" />
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Operate */}
      <section className="w-full px-6 py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-px w-10 bg-brand/40" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand">
                How We Operate
              </p>
              <span className="h-px w-10 bg-brand/40" />
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-primary tracking-tight">
              A Straightforward, Hands-On Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {approach.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 md:p-7 hover:border-brand/40 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-5">
                  <step.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full px-6 pb-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl bg-accent text-white px-8 py-8 md:px-12 md:py-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 md:border-r md:border-white/15 md:pr-10">
              <div className="bg-white rounded-xl px-4 py-2.5 shrink-0">
                <img
                  src="/rw-2.png"
                  alt="Riskwood Consulting logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-lg md:text-2xl font-black tracking-tight leading-tight">
                  Ready to Work with Riskwood?
                </h2>
                <p className="text-sm text-white/70 mt-1">
                  Speak to our team about your accreditation and compliance requirements.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:bg-brand-hover transition-all px-6 py-3.5 rounded-md text-sm font-bold shrink-0 md:ml-auto"
            >
              Book a Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
