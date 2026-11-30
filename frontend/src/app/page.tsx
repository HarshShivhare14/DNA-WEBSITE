import type { Metadata } from 'next';
import {
  AboutAgencySection,
  FaqSection,
  HeroSection,
  HomeIndustriesPreviewSection,
  HomeProcessOverviewSection,
  HomeServicesPreviewSection,
  HomeWorkingApproachSection,
  WhyChooseUsSection,
} from '@/components/sections/home';
import { InsurerPortfolioSection } from '@/components/sections/industries/InsurerPortfolioSection';
import { CtaSection } from '@/components/ui';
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
      'Field-verified medical, hospital, motor, and life claim investigations for insurance carriers, TPAs, and authorised institutions.',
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
      {/* 1. Premium Hero Section */}
      <HeroSection />
      {/* 2. Agency Introduction */}
      <AboutAgencySection />
      {/* 3. Brief Overview & 4. Featured Service Cards Linking to Individual URLs */}
      <HomeServicesPreviewSection />
      {/* 5. Why Choose Us */}
      <WhyChooseUsSection />
      {/* 6. Investigation Process Overview */}
      <HomeProcessOverviewSection />
      {/* 7. Industries We Serve */}
      <HomeIndustriesPreviewSection />
      {/* 7b. Insurers & TPAs Whose Claims We Investigate */}
      <InsurerPortfolioSection tone="navy" compactHeader />
      {/* 8. Professional Working Approach */}
      <HomeWorkingApproachSection />
      {/* 9. FAQ */}
      <FaqSection />
      {/* 10. Final Contact CTA */}
      <CtaSection
        title="Ready to Verify a High-Value or Complex Claim?"
        description="Share your jurisdictional requirements and verification goals with our investigative leadership for prompt, confidential assignment scoping."
      />
    </>
  );
}
