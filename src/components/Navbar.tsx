"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X, PhoneCall } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

type NavChild = { name: string; path: string };
type NavLink = { name: string; path: string; children?: NavChild[] };

const links: NavLink[] = [
  { name: "ABOUT", path: "/about" },
  {
    name: "ISO CERTIFICATION",
    path: "/iso-9001-consultants",
    children: [
      { name: "ISO 9001 Consultancy", path: "/iso-9001-consultants" },
      { name: "ISO 14001 Consultancy", path: "/iso-14001-consultants" },
      { name: "ISO 45001 Consultancy", path: "/iso-45001-consultants" },
      { name: "ISO 27001 Consultancy", path: "/iso-27001-consultants" },
    ],
  },
  {
    name: "SERVICES",
    path: "/accreditations",
    children: [
      { name: "Managed Accreditations", path: "/managed-accreditations" },
      { name: "ISO Internal Audits", path: "/iso-internal-audits" },
      { name: "Gap Analysis", path: "/compliance-gap-analysis" },
      { name: "Documentation", path: "/compliance-documentation" },
      { name: "Ongoing Support", path: "/ongoing-compliance-support" },
    ],
  },
  {
    name: "INDUSTRIES",
    path: "/industries",
    children: [
      { name: "Construction", path: "/iso-certification-construction" },
      { name: "Electrical Contractors", path: "/iso-certification-electrical-contractors" },
      { name: "Manufacturing", path: "/iso-certification-manufacturing" },
      { name: "Facilities Management", path: "/iso-certification-facilities-management" },
      { name: "Logistics", path: "/iso-certification-logistics" },
      { name: "Technology", path: "/iso-certification-technology" },
    ],
  },
  {
    name: "RESOURCES",
    path: "/news",
    children: [
      { name: "All Resources", path: "/news" },
      { name: "Accreditation Assessment", path: "/calculator" },
      { name: "Case Studies", path: "/company/success-stories" },
    ],
  },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 20);
    });
  }, [scrollY]);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const isLinkActive = (link: NavLink) => {
    if (link.path === "/") return pathname === "/";
    if (pathname === link.path || pathname.startsWith(`${link.path}/`)) return true;
    return (link.children ?? []).some((child) => pathname === child.path);
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 bg-white ${
          isScrolled ? "shadow-md border-b border-slate-200" : "border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4 w-full h-24 md:h-28">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/rw-2.png"
              alt="Riskwood Accreditation Support"
              className="h-20 md:h-24 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {links.map((link) => {
              const active = isLinkActive(link);
              return (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.path}
                    className={`relative flex items-center gap-1 text-[11px] font-bold tracking-widest transition-colors py-2 ${
                      active ? "text-brand" : "text-slate-700 hover:text-brand"
                    }`}
                  >
                    {link.name}
                    {link.children && (
                      <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
                    )}
                    {active && (
                      <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-brand rounded-full" />
                    )}
                  </Link>

                  {link.children && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-white rounded-lg shadow-xl border border-slate-200 py-2 w-60">
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            href={child.path}
                            className="block px-4 py-2.5 text-xs font-bold tracking-wide text-slate-600 hover:text-brand hover:bg-slate-50 transition-colors"
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-5 shrink-0">
            {siteConfig.phone && (
              <a
                href={`tel:${siteConfig.phoneHref || siteConfig.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-sm font-bold text-primary hover:text-brand transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-brand" />
                {siteConfig.phone}
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand text-white hover:bg-brand-hover transition-all px-5 py-2.5 rounded-md text-xs font-bold tracking-wider group"
            >
              Contact Us
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden relative z-50 p-2 text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[90] bg-white pt-24 px-6 pb-12 flex flex-col overflow-y-auto"
          >
            <nav className="flex flex-col gap-6 mt-8">
              {links.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.08 }}
                >
                  {link.children ? (
                    <div>
                      <button
                        onClick={() => setOpenSubmenu(openSubmenu === link.name ? null : link.name)}
                        className="flex items-center justify-between w-full text-2xl font-black text-primary hover:text-brand transition-colors"
                        aria-expanded={openSubmenu === link.name}
                      >
                        {link.name}
                        <ChevronDown
                          className={`w-6 h-6 transition-transform duration-300 ${
                            openSubmenu === link.name ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openSubmenu === link.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-3 pl-4 pt-4">
                              {link.children.map((child) => (
                                <Link
                                  key={child.path}
                                  href={child.path}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="text-lg font-bold text-slate-500 hover:text-brand transition-colors"
                                >
                                  {child.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-2xl font-black text-primary hover:text-brand transition-colors block"
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-col gap-4"
            >
              {siteConfig.phone && (
                <a
                  href={`tel:${siteConfig.phoneHref || siteConfig.phone.replace(/\s+/g, "")}`}
                  className="flex items-center justify-center gap-2 text-sm font-bold text-primary"
                >
                  <PhoneCall className="w-4 h-4 text-brand" />
                  {siteConfig.phone}
                </a>
              )}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand text-white py-4 rounded-lg text-sm font-bold tracking-wider w-full"
              >
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
