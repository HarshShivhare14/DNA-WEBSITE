import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/sections/legal/LegalDocumentView';
import { termsConditionsContent } from '@/data/legalContent';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions governing informational use of this Claim Investigation Agency website, authorised enquiries, and lawful verification boundaries.',
  alternates: {
    canonical: '/terms-and-conditions',
  },
  openGraph: {
    title: `Terms & Conditions | ${publicEnv.agencyName}`,
    description:
      'Terms of website use, mandate acceptance boundaries, and objective fact-finding principles.',
    url: '/terms-and-conditions',
    type: 'website',
  },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentView
      breadcrumbLabel="Terms & Conditions"
      eyebrow={termsConditionsContent.eyebrow}
      title={termsConditionsContent.title}
      summary={termsConditionsContent.summary}
      effectiveDate={termsConditionsContent.effectiveDate}
      reviewNotice={termsConditionsContent.reviewNotice}
      sections={termsConditionsContent.sections}
    />
  );
}
