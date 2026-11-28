import type { Metadata } from 'next';
import { DocumentVerificationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Document Verification',
  description:
    'Primary-source document verification covering authenticity and internal consistency checks of submitted certificates, bills, official filings, and exhibits.',
  alternates: {
    canonical: '/services/document-verification',
  },
  openGraph: {
    title: `Document Verification | ${publicEnv.agencyName}`,
    description:
      'Issuing-source authenticity and consistency checks for claim documents and official exhibits.',
    url: '/services/document-verification',
    type: 'article',
  },
};

export default function DocumentVerificationPage() {
  return <DocumentVerificationContent />;
}
