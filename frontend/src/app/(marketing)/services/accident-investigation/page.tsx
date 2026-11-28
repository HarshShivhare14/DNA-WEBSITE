import type { Metadata } from 'next';
import { AccidentInvestigationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Accident Investigation',
  description:
    'Site verification and factual accident investigation covering incident circumstances, available physical evidence, police filings, and independent witness information.',
  alternates: {
    canonical: '/services/accident-investigation',
  },
  openGraph: {
    title: `Accident Investigation | ${publicEnv.agencyName}`,
    description:
      'On-site inspection, witness canvassing, and timeline reconstruction for accident claims.',
    url: '/services/accident-investigation',
    type: 'article',
  },
};

export default function AccidentInvestigationPage() {
  return <AccidentInvestigationContent />;
}
