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
import { homepageFaqs } from '@/data/homepageContent';
import { publicEnv } from '@/lib/env';
import { buildFaqJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: `${publicEnv.agencyName} | Professional Insurance Claim Investigation Agency`,
  description:
    'Independent insurance claim investigation and verification agency specializing in medical claims, hospital verification, motor claims, death claims, and field verification.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'claim investigation agency',
    'insurance claim verification',
    'medical claim investigation',
    'hospital verification',
    'motor claim investigation',
    'death claim investigation',
    'field investigation',
  ],
  openGraph: {
    title: `${publicEnv.agencyName} | Objective Insurance Claim Investigations`,
    description:
      'Field-verified medical, hospital, motor, and life claim investigations for insurance carriers, TPAs, and legal counsel.',
    url: '/',
    type: 'website',
  },
};

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(homepageFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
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
