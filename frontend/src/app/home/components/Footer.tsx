"use client";

import Link from "next/link";
import { ChevronRight, Clock, Lock, Mail, Phone } from "lucide-react";
import { getAllServices } from "@/data/dna/servicesData";
import { publicEnv } from "@/lib/env";

export default function Footer() {
  const services = getAllServices();
  const coreServices = services.slice(0, 5);
  const verificationServices = services.slice(5);

  return (
    <footer className="bg-slate-50/85 pt-16 pb-8 border-t border-slate-200/80 text-[#1D2F4F] transition-colors duration-300 mt-auto">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-10">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0 mb-12">
          {/* Brand Column */}
          <div className="lg:w-[32%] lg:pr-10 lg:border-r border-slate-200/80 shrink-0">
            <Link href="/" className="inline-flex items-center gap-3 mb-5 w-fit group">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1D3A] text-white border border-[#5B7CF0]/30 shadow-xs"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path
                    d="M12 2.5L19.5 6V12.2C19.5 16.9 16.3 20.6 12 21.8C7.7 20.6 4.5 16.9 4.5 12.2V6L12 2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M9 12.2L11.1 14.3L15.3 9.9"
                    stroke="#2FE0D0"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-black text-sm tracking-tight text-[#0B1D3A]">
                  {publicEnv.agencyName}
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5B7CF0]">
                  Independent Claim Verification
                </span>
              </span>
            </Link>

            <p className="text-[#1D2F4F]/75 text-xs sm:text-sm leading-relaxed mb-6 pr-2">
              Independent claim investigation and verification agency delivering objective
              fact-finding, institutional corroboration, and structured reporting for insurers,
              intermediaries, TPAs, and authorised organisations.
            </p>

            <div className="flex flex-col gap-3 mb-5 text-xs sm:text-sm text-[#1D2F4F]/85">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#5B7CF0]/10 flex items-center justify-center text-[#5B7CF0] shrink-0">
                  <Mail size={14} />
                </div>
                <span>enquiries@agency-domain.example</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#5B7CF0]/10 flex items-center justify-center text-[#5B7CF0] shrink-0">
                  <Phone size={14} />
                </div>
                <span>+91 (000) 000-0000</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#5B7CF0]/10 flex items-center justify-center text-[#5B7CF0] shrink-0">
                  <Clock size={14} />
                </div>
                <span>Monday – Saturday · Business Hours</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#5B7CF0]/25 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0B1D3A] shadow-2xs">
              <Lock size={12} className="text-[#5B7CF0]" />
              <span>Confidential Intake · Zero Contingency Bias</span>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:w-[68%] lg:pl-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Core Investigation Services */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#0B1D3A] mb-5 pb-2 border-b-2 border-[#5B7CF0] inline-block">
                <Link href="/services" className="hover:text-[#5B7CF0] transition-colors">
                  Claim Services
                </Link>
              </h4>
              <ul className="flex flex-col gap-3">
                {coreServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex items-start gap-2 text-xs text-[#1D2F4F]/75 hover:text-[#0B1D3A] transition-colors group leading-snug"
                    >
                      <ChevronRight
                        size={13}
                        className="text-[#5B7CF0] group-hover:translate-x-1 transition-transform shrink-0 mt-0.5"
                      />
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Field & Record Verification */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#0B1D3A] mb-5 pb-2 border-b-2 border-[#5B7CF0] inline-block">
                <Link href="/services" className="hover:text-[#5B7CF0] transition-colors">
                  Verifications
                </Link>
              </h4>
              <ul className="flex flex-col gap-3">
                {verificationServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex items-start gap-2 text-xs text-[#1D2F4F]/75 hover:text-[#0B1D3A] transition-colors group leading-snug"
                    >
                      <ChevronRight
                        size={13}
                        className="text-[#5B7CF0] group-hover:translate-x-1 transition-transform shrink-0 mt-0.5"
                      />
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Methodology & Sectors */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#0B1D3A] mb-5 pb-2 border-b-2 border-[#5B7CF0] inline-block">
                Methodology
              </h4>
              <ul className="flex flex-col gap-3">
                {[
                  { name: "Investigation Process", href: "/investigation-process" },
                  { name: "Industries We Serve", href: "/industries" },
                  { name: "Insurer & TPA Portfolios", href: "/industries#insurer-portfolio" },
                  { name: "Why Choose Us", href: "/why-choose-us" },
                  { name: "All 9 Practice Areas", href: "/services" },
                ].map((item) => (
                  <li key={item.href + item.name}>
                    <Link
                      href={item.href}
                      className="flex items-start gap-2 text-xs text-[#1D2F4F]/75 hover:text-[#0B1D3A] transition-colors group leading-snug"
                    >
                      <ChevronRight
                        size={13}
                        className="text-[#5B7CF0] group-hover:translate-x-1 transition-transform shrink-0 mt-0.5"
                      />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Agency & Governance */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#0B1D3A] mb-5 pb-2 border-b-2 border-[#5B7CF0] inline-block">
                Agency
              </h4>
              <ul className="flex flex-col gap-3">
                {[
                  { name: "Home", href: "/" },
                  { name: "About Us", href: "/about" },
                  { name: "Contact Desk", href: "/contact" },
                  { name: "Privacy Policy", href: "/privacy-policy" },
                  { name: "Terms & Conditions", href: "/terms-and-conditions" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-xs text-[#1D2F4F]/75 hover:text-[#0B1D3A] transition-colors group"
                    >
                      <ChevronRight
                        size={13}
                        className="text-[#5B7CF0] group-hover:translate-x-1 transition-transform"
                      />
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#1D2F4F]/65">
          <p>&copy; 2026 {publicEnv.agencyName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#0B1D3A] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-300">|</span>
            <Link href="/terms-and-conditions" className="hover:text-[#0B1D3A] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-slate-300">|</span>
            <Link href="/contact" className="hover:text-[#0B1D3A] transition-colors">
              Request an Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
