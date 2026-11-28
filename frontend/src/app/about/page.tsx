import type { Metadata } from 'next';
import {
  AboutHeroSection,
  AboutIndustriesAndCtaSection,
  AboutIntroSection,
  ApproachAndReportingSection,
  CoreValuesSection,
  MissionVisionSection,
  StandardsSection,
} from '@/components/sections/about';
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
      'Disciplined field verification, responsible information handling, and objective reporting for insurance carriers, TPAs, and defense counsel.',
    url: '/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <AboutIntroSection />
      <MissionVisionSection />
      <CoreValuesSection />
      <ApproachAndReportingSection />
      <StandardsSection />
      <AboutIndustriesAndCtaSection />
    </>
  );
}
