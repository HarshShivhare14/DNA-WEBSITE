import type { Metadata } from 'next';
import { FieldInvestigationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Field Investigation',
  description:
    'On-ground field investigation covering physical site verification, discreet local enquiries, and voluntary claimant or witness interviews across jurisdictions.',
  alternates: {
    canonical: '/services/field-investigation',
  },
  openGraph: {
    title: `Field Investigation | ${publicEnv.agencyName}`,
    description:
      'Physical field inspections, local vicinity enquiries, and structured factual interviews.',
    url: '/services/field-investigation',
    type: 'article',
  },
};

export default function FieldInvestigationPage() {
  return <FieldInvestigationContent />;
}
