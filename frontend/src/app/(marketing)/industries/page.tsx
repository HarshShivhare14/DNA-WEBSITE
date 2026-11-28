import type { Metadata } from 'next';
import { Building2 } from 'lucide-react';
import { IndustriesShowcaseGrid } from '@/components/sections/industries/IndustriesShowcaseGrid';
import { IndustryRequirementsSection } from '@/components/sections/industries/IndustryRequirementsSection';
import {
  Container,
  CtaSection,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/ui';
import { industriesWeServe } from '@/data/processIndustriesWhyData';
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
      />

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
