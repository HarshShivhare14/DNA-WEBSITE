import type { Metadata } from 'next';
import { DeathClaimInvestigationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Death Claim Investigation',
  description:
    'Sensitive, authorised death claim investigation covering available death documentation, hospital information, authorised medical records, and loss circumstances.',
  alternates: {
    canonical: '/services/death-claim-investigation',
  },
  openGraph: {
    title: `Death Claim Investigation | ${publicEnv.agencyName}`,
    description:
      'Respectful, primary-source verification of municipal death records, hospital details, and authorised medical history.',
    url: '/services/death-claim-investigation',
    type: 'article',
  },
};

export default function DeathClaimInvestigationPage() {
  return <DeathClaimInvestigationContent />;
}
