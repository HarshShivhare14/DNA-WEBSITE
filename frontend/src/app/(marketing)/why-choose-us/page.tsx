import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { WhyChooseUsGrid } from '@/components/sections/why-choose-us/WhyChooseUsGrid';
import {
  Container,
  CtaSection,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/ui';
import { whyChooseUsPillars } from '@/data/processIndustriesWhyData';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Why Choose Us',
  description:
    'Discover why insurers, TPAs, and authorised organisations trust our professional approach, confidential handling, structured process, objective reporting, attention to detail, and responsible verification practices.',
  alternates: {
    canonical: '/why-choose-us',
  },
  openGraph: {
    title: `Why Choose Us | ${publicEnv.agencyName}`,
    description:
      'Professional approach, confidential handling, structured process, and objective reporting across every claim file.',
    url: '/why-choose-us',
    type: 'website',
  },
};

export default function WhyChooseUsPage() {
  const whyAside = (
    <div className="rounded-2xl border border-white/15 bg-navy-elevated/90 p-6 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-cyan">
          Core Practice Pillars
        </span>
        <ShieldCheck className="h-4 w-4 text-cyan" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
        {whyChooseUsPillars.map((pillar, index) => (
          <div
            key={pillar.id}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"
          >
            <span className="font-mono text-[10px] text-cyan">0{index + 1}</span>
            <p className="mt-0.5 font-heading font-semibold text-white">{pillar.title}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Why Choose Us' }]}
        eyebrow="Agency Commitments"
        eyebrowIcon={<ShieldCheck className="h-3.5 w-3.5" />}
        title="Why Organisations Rely on Our Verification Practice"
        description="Credible claim verification rests on ethical conduct, structured execution, and unbiased reporting—never shortcuts or unsupported assertions."
        primaryAction={{ label: 'Contact Us', href: '/contact', variant: 'accent' }}
        secondaryAction={{
          label: 'View Investigation Process',
          href: '/investigation-process',
          variant: 'outline-light',
        }}
        aside={whyAside}
      />

      <Section tone="white" spacing="default">
        <Container>
          <SectionHeader
            eyebrow="Six Core Pillars"
            title="Disciplined Standards Across Every Assignment"
            description="Every referral is guided by consistent operational safeguards from initial intake through final report delivery."
          />

          <div className="mt-12">
            <WhyChooseUsGrid pillars={whyChooseUsPillars} />
          </div>
        </Container>
      </Section>

      <CtaSection
        badge="Responsible Stewardship"
        title="Discuss a Claim Verification Mandate With Our Team"
        description="Share your verification scope through our confidential enquiry desk for prompt, structured scoping."
      />
    </>
  );
}
