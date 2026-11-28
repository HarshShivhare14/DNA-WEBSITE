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
