import Link from 'next/link';
import { ArrowUpRight, Clock, Lock, Mail, Phone, ShieldCheck } from 'lucide-react';
import { BrandLogo, Container } from '@/components/ui';
import { publicEnv } from '@/lib/env';
import {
  footerContactDetails,
  footerLegalLinks,
  footerQuickLinks,
  getConfiguredSocialLinks,
  getFooterServiceLinks,
} from './footerConfig';

export function Footer() {
  const serviceLinks = getFooterServiceLinks();
  const socialLinks = getConfiguredSocialLinks();

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-navy-border bg-navy text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-corporate-grid opacity-55"
      />

      <Container className="relative z-10 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Agency Introduction */}
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo agencyName={publicEnv.agencyName} dark />
            <p className="max-w-sm text-sm leading-relaxed text-slate-300/90">
              Independent claim investigation and verification agency delivering objective
              fact-finding, institutional verification, and structured reporting for insurers,
              intermediaries, TPAs, and authorised organisations.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-3.5 py-1.5 text-xs font-medium text-cyan">
              <Lock className="h-3.5 w-3.5" />
              <span>Strictly Confidential Intake Protocol</span>
            </div>

            {socialLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan/50 hover:text-cyan"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: All 9 Investigation Service Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
              Investigation Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information & Legal */}
          <div className="space-y-6 lg:col-span-3">
            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
                Contact Desk
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5 text-slate-300">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  <span>{footerContactDetails.emailPlaceholder}</span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-300">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  <span>{footerContactDetails.phonePlaceholder}</span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-300">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  <span>{footerContactDetails.hours}</span>
                </li>
              </ul>

              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-white transition hover:text-cyan"
              >
                <span>Request an Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="border-t border-white/10 pt-5">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Legal &amp; Governance
              </h4>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {footerLegalLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {publicEnv.agencyName}. All rights reserved.</p>
          <p className="inline-flex items-center gap-2 text-slate-400">
            <ShieldCheck className="h-4 w-4 text-cyan" />
            <span>Statutory Compliance · Objective Reporting · Zero Contingency Bias</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
