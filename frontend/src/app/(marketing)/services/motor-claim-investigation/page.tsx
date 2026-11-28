import type { Metadata } from 'next';
import { MotorClaimInvestigationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Motor Claim Investigation',
  description:
    'Objective motor claim investigation covering accident circumstances, vehicle damage consistency, driver details, available vehicle documentation, and witness accounts.',
  alternates: {
    canonical: '/services/motor-claim-investigation',
  },
  openGraph: {
    title: `Motor Claim Investigation | ${publicEnv.agencyName}`,
    description:
      'Field verification of motor accident circumstances, vehicle damage, driver identity, and documentation.',
    url: '/services/motor-claim-investigation',
    type: 'article',
  },
};

export default function MotorClaimInvestigationPage() {
  return <MotorClaimInvestigationContent />;
}
