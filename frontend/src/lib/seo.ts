import type { FaqEntry } from '@/data/homepageContent';
import type { InvestigationServiceDetail } from '@/data/servicesData';
import { publicEnv } from '@/lib/env';

export function buildOrganizationJsonLd() {
  const baseUrl = publicEnv.siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: publicEnv.agencyName,
    url: baseUrl,
    description:
      'Independent claim investigation and verification agency serving insurance carriers, intermediaries, Third Party Administrators, and corporate risk teams.',
    serviceType: 'Insurance Claim Investigation & Verification',
  };
}

export function buildServiceJsonLd(service: InvestigationServiceDetail) {
  const baseUrl = publicEnv.siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.tagline,
    serviceType: service.category,
    provider: {
      '@type': 'ProfessionalService',
      name: publicEnv.agencyName,
      url: baseUrl,
    },
    url: `${baseUrl}/services/${service.slug}`,
  };
}

export function buildFaqJsonLd(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
