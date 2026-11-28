import type { Metadata } from 'next';
import {
  AboutHeroSection,
  AboutIntroSection,
  ApproachAndReportingSection,
  CoreValuesSection,
  MissionVisionSection,
  StandardsSection,
} from '@/components/sections/about';
import { CtaSection } from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about our independent claim investigation agency—our mission, vision, core values, confidentiality commitments, investigation standards, and objective reporting.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `About ${publicEnv.agencyName} | Independent Claim Verification`,
    description:
      'Disciplined field verification, responsible information handling, and objective reporting for insurance carriers, TPAs, and authorised institutions.',
    url: '/about',
    type: 'website',
  },
};

export default function AboutPage() {
  const { cta } = aboutProfileContent;

  return (
    <>
      <AboutHeroSection />
      <AboutIntroSection />
      <MissionVisionSection />
      <CoreValuesSection />
      <ApproachAndReportingSection />
      <StandardsSection />
      <CtaSection
        badge={cta.eyebrow}
        title={cta.title}
        description={cta.description}
      />
    </>
  );
}
