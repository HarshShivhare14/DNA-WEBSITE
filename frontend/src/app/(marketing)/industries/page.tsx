import type { Metadata } from 'next';
import { Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { IndustriesShowcaseGrid } from '@/components/sections/industries/IndustriesShowcaseGrid';
import { IndustryRequirementsSection } from '@/components/sections/industries/IndustryRequirementsSection';
import { InsurerPortfolioSection } from '@/components/sections/industries/InsurerPortfolioSection';
import {
  Container,
  CtaSection,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/ui';
import { industriesWeServe, investigatedCompanies } from '@/data/processIndustriesWhyData';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description:
    'Claim investigation and verification support for insurance companies, insurance intermediaries, Third Party Administrators (TPAs), corporate organisations, and other authorised institutions.',
  alternates: {
    canonical: '/industries',
  },
  openGraph: {
    title: `Industries We Serve | ${publicEnv.agencyName}`,
    description:
      'Authorised verification support for insurers, intermediaries, TPAs, corporations, and legal institutions.',
    url: '/industries',
    type: 'website',
  },
};

export default function IndustriesPage() {
  const heroAside = (
    <div className="rounded-2xl border border-white/15 bg-navy-elevated/90 p-6 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-cyan">
          Active Sector Coverage
        </span>
        <ShieldCheck className="h-4 w-4 text-cyan" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
          <p className="font-heading text-2xl font-extrabold text-white">
            {investigatedCompanies.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-300">Insurer &amp; TPA Portfolios</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
          <p className="font-heading text-2xl font-extrabold text-white">
            {industriesWeServe.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-300">Authorised Sectors</p>
        </div>
      </div>
      <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
        <li className="flex items-center gap-2">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan" />
          <span>Health, General, Life &amp; TPA Claims Disciplines</span>
        </li>
        <li className="flex items-center gap-2">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan" />
          <span>Multi-City Field &amp; Institutional Verification</span>
        </li>
      </ul>
    </div>
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Industries' }]}
        eyebrow="Sectors Supported"
        eyebrowIcon={<Building2 className="h-3.5 w-3.5" />}
        title="Industries & Authorised Institutions We Serve"
        description="Tailored field verification, institutional corroboration, and documentary review built for organisations managing claim integrity and risk exposure."
        primaryAction={{
          label: 'Discuss Sector Requirements',
          href: '/contact',
          variant: 'accent',
        }}
        secondaryAction={{ label: 'Explore Services', href: '/services', variant: 'outline-light' }}
        aside={heroAside}
      />

      <InsurerPortfolioSection tone="white" />

      <Section tone="light" spacing="default">
        <Container>
          <SectionHeader
            eyebrow="Authorised Client Sectors"
            title="Verification Capabilities Aligned to Your Operating Model"
            description="We partner strictly with authorised institutions and organisations seeking objective factual clarity across claims and risk files."
          />

          <div className="mt-12">
            <IndustriesShowcaseGrid industries={industriesWeServe} />
          </div>
        </Container>
      </Section>

      <IndustryRequirementsSection />

      <CtaSection
        badge="Authorised Engagements Only"
        title="Need Verification Support for Your Organisation?"
        description="Connect with our investigative leadership to outline your referral workflow and compliance requirements."
      />
    </>
  );
}
