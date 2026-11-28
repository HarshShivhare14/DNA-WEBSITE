import type { Metadata } from 'next';
import { MedicalClaimInvestigationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Medical Claim Investigation',
  description:
    'Authorised medical claim investigation covering patient identity, hospital admission, IPD/OPD records, treatment timelines, discharge documentation, and medical bills.',
  alternates: {
    canonical: '/services/medical-claim-investigation',
  },
  openGraph: {
    title: `Medical Claim Investigation | ${publicEnv.agencyName}`,
    description:
      'Authorised primary-source verification of patient identity, admissions, IPD/OPD logs, and medical bills.',
    url: '/services/medical-claim-investigation',
    type: 'article',
  },
};

export default function MedicalClaimInvestigationPage() {
  return <MedicalClaimInvestigationContent />;
}
