import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, PhoneCall } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export type ServiceSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ServiceFaq = { q: string; a: string };
export type RelatedLink = { label: string; href: string };

export type ServicePageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  /** Supporting hero image. Pages without one fall back to a text-only hero. */
  image?: string;
  imageAlt?: string;
  breadcrumbs: { label: string; href?: string }[];
  sections: ServiceSection[];
  faqs?: ServiceFaq[];
  related?: RelatedLink[];
  cta: { heading: string; text: string };
};

/**
 * Reusable layout for commercial service landing pages.
 * Rendered on the server (no client JS) for speed and SEO.
 */
export default function ServicePage({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  breadcrumbs,
  sections,
  faqs,
  related,
  cta,
}: ServicePageProps) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: title,
      serviceType: eyebrow,
      description: intro,
      ...(image ? { image: `https://riskwood.co.uk${image}` } : {}),
      provider: {
        "@type": "Organization",
        name: "Riskwood Consulting Ltd",
        url: "https://riskwood.co.uk",
      },
      areaServed: { "@type": "Country", name: "United Kingdom" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://riskwood.co.uk/",
        },
        ...breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: b.label,
          ...(b.href ? { item: `https://riskwood.co.uk${b.href}` } : {}),
        })),
      ],
    },
  ];

  const heroCopy = (
    <>
      <span className="inline-flex items-center gap-2 bg-accent/10 text-accent text-[10px] md:text-xs font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-5">
        {eyebrow}
      </span>
      <h1 className="text-3xl md:text-[2.75rem] font-black text-primary leading-[1.12] mb-6 tracking-tight">
        {title}
      </h1>
      <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed">
        {intro}
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/contact" className="kairo-button justify-center">
          Get Started <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/accreditations" className="kairo-button-outline justify-center">
          Explore All Services
        </Link>
      </div>
      {siteConfig.phone && (
        <p className="mt-7 flex items-center gap-2 text-sm text-muted-foreground">
          <PhoneCall className="w-4 h-4 text-accent" />
          Prefer to talk? Call{" "}
          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="font-bold text-primary hover:text-accent transition-colors"
          >
            {siteConfig.phone}
          </a>
        </p>
      )}
    </>
  );

  return (
    <div className="flex flex-col items-center w-full bg-background min-h-screen">
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white border-b border-black/5">
        <div className="absolute -top-28 -right-24 w-[420px] h-[420px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-[320px] h-[320px] bg-primary/5 rounded-full blur-[90px] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto w-full px-6 pt-10 md:pt-14 pb-14 md:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3" />
                {b.href ? (
                  <Link href={b.href} className="hover:text-accent transition-colors">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-primary">{b.label}</span>
                )}
              </span>
            ))}
          </nav>

          {image ? (
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mt-8">
              <div className="lg:col-span-6">{heroCopy}</div>
              <div className="lg:col-span-6">
                <div className="relative">
                  <div
                    className="absolute -inset-4 bg-gradient-to-tr from-accent/15 to-primary/10 rounded-[2.5rem] blur-2xl"
                    aria-hidden
                  />
                  <div className="relative aspect-[4/3] rounded-[1.75rem] overflow-hidden ring-1 ring-black/5 shadow-2xl shadow-primary/10">
                    <img
                      src={image}
                      alt={imageAlt ?? title}
                      className="w-full h-full object-cover"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mt-8">{heroCopy}</div>
          )}
        </div>
      </section>

      {/* Body sections */}
      <section className="w-full px-6 py-16 md:py-20">
        <div className="max-w-4xl mx-auto space-y-14">
          {sections.map((s, i) => (
            <div key={i}>
              <h2 className="relative text-2xl md:text-3xl font-black text-primary tracking-tight mb-5 pl-5">
                <span className="absolute left-0 top-1.5 bottom-1.5 w-1.5 rounded-full bg-accent" />
                {s.heading}
              </h2>
              {s.paragraphs?.map((p, j) => (
                <p
                  key={j}
                  className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4"
                >
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="grid sm:grid-cols-2 gap-3 mt-6">
                  {s.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 rounded-xl bg-slate-50 border border-black/5 px-4 py-3.5 text-sm md:text-base text-muted-foreground"
                    >
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="w-full px-6 py-16 md:py-20 bg-slate-50 border-y border-black/5">
          <div className="max-w-4xl mx-auto">
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-accent">
              Answers
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-primary tracking-tight mt-3 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="grid gap-3">
              {faqs.map((f, i) => (
                <details
                  key={i}
                  className="group bg-white rounded-xl border border-black/5 shadow-sm px-6 py-5 open:border-accent/30 open:shadow-md transition-all"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-primary">
                    <span>{f.q}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-4">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related services */}
      {related && related.length > 0 && (
        <section className="w-full px-6 py-16 md:py-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-primary tracking-tight mb-6">
              Related Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((r, i) => (
                <Link
                  key={i}
                  href={r.href}
                  className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-accent/50 hover:-translate-y-0.5 transition-all p-5 flex items-center justify-between gap-3"
                >
                  <span className="text-sm font-bold text-primary group-hover:text-accent transition-colors">
                    {r.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 group-hover:text-accent group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="w-full py-20 px-6 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4">{cta.heading}</h2>
          <p className="text-white/70 mb-8 leading-relaxed md:text-lg">{cta.text}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-accent text-white hover:bg-accent/90 transition-all px-8 py-4 rounded-lg text-sm font-bold uppercase tracking-wider group"
            >
              Speak to Riskwood
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            {siteConfig.phone && (
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 border border-white/25 text-white hover:bg-white/10 transition-all px-8 py-4 rounded-lg text-sm font-bold uppercase tracking-wider"
              >
                <PhoneCall className="w-4 h-4" />
                {siteConfig.phone}
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
