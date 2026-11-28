import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/sections/legal/LegalDocumentView';
import { privacyPolicyContent } from '@/data/legalContent';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy explaining how business enquiry submissions, website security logs, and confidentiality boundaries are handled on our Claim Investigation Agency website.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: `Privacy Policy | ${publicEnv.agencyName}`,
    description:
      'Confidentiality boundaries and enquiry data handling practices for our public Claim Investigation Agency website.',
    url: '/privacy-policy',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentView
      breadcrumbLabel="Privacy Policy"
      eyebrow={privacyPolicyContent.eyebrow}
      title={privacyPolicyContent.title}
      summary={privacyPolicyContent.summary}
      effectiveDate={privacyPolicyContent.effectiveDate}
      reviewNotice={privacyPolicyContent.reviewNotice}
      sections={privacyPolicyContent.sections}
    />
  );
}
