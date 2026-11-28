import type { Metadata } from 'next';
import {
  AboutAgencySection,
  FaqSection,
  FinalEnquiryCtaSection,
  HeroSection,
  IndustriesSection,
  InvestigationProcessSection,
  MainServicesSection,
  SpecializedHighlightsSection,
  WhyChooseUsSection,
} from '@/components/sections/home';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: `${publicEnv.agencyName} | Professional Insurance Claim Investigation Agency`,
  description:
    'Independent insurance claim investigation and verification agency specializing in medical claims, hospital verification, motor claims, death claims, and SIU field support.',
  keywords: [
    'claim investigation agency',
    'insurance claim verification',
    'medical claim investigation',
    'hospital verification',
    'motor claim investigation',
    'death claim investigation',
    'SIU field support',
  ],
  openGraph: {
    title: `${publicEnv.agencyName} | Objective Insurance Claim Investigations`,
    description:
      'Field-verified medical, hospital, motor, and life claim investigations for insurance carriers, TPAs, and legal counsel.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutAgencySection />
      <MainServicesSection />
      <SpecializedHighlightsSection />
      <InvestigationProcessSection />
      <WhyChooseUsSection />
      <IndustriesSection />
      <FaqSection />
      <FinalEnquiryCtaSection />
    </>
  );
}
