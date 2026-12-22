import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ArrowRight, ShieldCheck, BookOpen, TrendingUp, CheckCircle2, PhoneCall } from "lucide-react";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const siteDescription =
  "Riskwood helps UK businesses achieve ISO certification, secure contractor accreditations and maintain compliance \u2014 without the paperwork headache.";

// Accurate, visible-only business information (no invented address, phone or ratings).
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Riskwood Consulting Ltd",
  alternateName: "Riskwood",
  url: "https://riskwood.co.uk",
  logo: "https://riskwood.co.uk/rw-2.png",
  email: "hello@riskwood.co.uk",
  telephone: siteConfig.phoneHref,
  description: siteDescription,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postcode,
    addressCountry: siteConfig.address.country,
  },
  areaServed: { "@type": "Country", name: "United Kingdom" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Riskwood",
  url: "https://riskwood.co.uk",
  publisher: { "@type": "Organization", name: "Riskwood Consulting Ltd" },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://riskwood.co.uk"),
  title: {
    default: "ISO Certification & Contractor Accreditation Made Simple | Riskwood",
    template: "%s | Riskwood",
  },
  description: siteDescription,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  openGraph: {
    title: "ISO Certification & Contractor Accreditation Made Simple | Riskwood",
    description: siteDescription,
    url: "https://riskwood.co.uk",
    siteName: "Riskwood",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 800,
        alt: "Riskwood Consulting",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ISO Certification & Contractor Accreditation Made Simple | Riskwood",
    description: siteDescription,
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
        <Navbar />
        
        <main className="flex-grow pt-24 md:pt-28">
          {children}
        </main>

        <footer className="bg-primary text-white pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
              
              {/* Brand Column */}
              <div className="lg:col-span-4 pr-0 lg:pr-8">
                <div className="mb-6 bg-white px-6 py-4 rounded-xl inline-block shadow-lg">
                  <img 
                    src="/rw-2.png" 
                    alt="Riskwood Consulting Logo" 
                    className="h-10 w-auto object-contain" 
                  />
                </div>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  Practical, expert support to help your organisation meet standards, pass audits and build a culture of compliance. Audit ready, every time.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-accent transition-colors group">
                  Schedule a Consultation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Navigation Columns */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10">
                {/* Services */}
                <div>
                  <h4 className="font-bold mb-6 text-xs uppercase tracking-widest text-white/40">Services</h4>
                  <ul className="space-y-4 text-sm text-white/80">
                    <li><Link href="/iso-9001-consultants" className="hover:text-accent transition-colors">ISO 9001</Link></li>
                    <li><Link href="/iso-27001-consultants" className="hover:text-accent transition-colors">ISO 27001</Link></li>
                    <li><Link href="/chas-accreditation" className="hover:text-accent transition-colors">CHAS Accreditation</Link></li>
                    <li><Link href="/solutions/cyber-essentials" className="hover:text-accent transition-colors">Cyber Essentials</Link></li>
                    <li><Link href="/accreditations" className="hover:text-accent transition-colors">View All Services</Link></li>
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <h4 className="font-bold mb-6 text-xs uppercase tracking-widest text-white/40">Company</h4>
                  <ul className="space-y-4 text-sm text-white/80">
                    <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                    <li><Link href="/industries" className="hover:text-accent transition-colors">Industries</Link></li>
                    <li><Link href="/news" className="hover:text-accent transition-colors">Resources</Link></li>
                    <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
                  </ul>
                </div>

                {/* Contact */}
                <div>
                  <h4 className="font-bold mb-6 text-xs uppercase tracking-widest text-white/40">Contact Us</h4>
                  <ul className="space-y-4 text-sm text-white/80">
                    <li className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" /> 
                      <span>hello@riskwood.co.uk</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <PhoneCall className="w-4 h-4 text-accent shrink-0 mt-0.5" /> 
                      <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-accent transition-colors">
                        {siteConfig.phone}
                      </a>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" /> 
                      <span className="leading-relaxed">
                        {siteConfig.address.street}, {siteConfig.address.city},
                        <br />
                        {siteConfig.address.region}, {siteConfig.address.postcode}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-white/40 gap-4">
              <p>© {new Date().getFullYear()} Riskwood Consulting Ltd. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <Link href="/legal/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/legal/terms-of-service" className="hover:text-white transition-colors">Terms & Conditions</Link>
              </div>
            </div>
          </div>
        </footer>

        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Analytics />
      </body>
    </html>
  );
}
