import Link from 'next/link';
import { ArrowUpRight, Lock, ShieldCheck } from 'lucide-react';
import { BrandLogo, Container } from '@/components/ui';
import { publicEnv } from '@/lib/env';

const practiceLinks = [
  { href: '/services/medical-claim-investigation', label: 'Medical Claim Investigation' },
  { href: '/services/hospital-verification', label: 'Hospital Verification' },
  { href: '/services/motor-claim-investigation', label: 'Motor Claim Investigation' },
  { href: '/services/accident-investigation', label: 'Accident Investigation' },
  { href: '/services/death-claim-investigation', label: 'Death Claim Investigation' },
  { href: '/services', label: 'All 9 Practice Areas' },
];

const firmLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About the Agency' },
  { href: '/investigation-process', label: 'Investigation Process' },
  { href: '/industries', label: 'Industries' },
  { href: '/why-choose-us', label: 'Why Choose Us' },
  { href: '/contact', label: 'Contact Us' },
];

const legalLinks = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-and-conditions', label: 'Terms & Conditions' },
];

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-navy-border bg-navy text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-corporate-grid opacity-55"
      />

      <Container className="relative z-10 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo agencyName={publicEnv.agencyName} dark />
            <p className="max-w-md text-sm leading-relaxed text-slate-300/90">
              Independent fact-finding, primary-source field verification, and objective
              evidentiary reporting serving insurance carriers, intermediaries, TPAs, and
              authorised institutions.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-3.5 py-1.5 text-xs font-medium text-cyan">
              <Lock className="h-3.5 w-3.5" />
              <span>Strictly Confidential Intake Protocol</span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
                Investigation Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {practiceLinks.map((item) => (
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

            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
                Agency
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {firmLinks.map((item) => (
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

            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
                Governance &amp; Desk
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {legalLinks.map((item) => (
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
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-white transition hover:text-cyan"
              >
                <span>Open Assignment Desk</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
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
