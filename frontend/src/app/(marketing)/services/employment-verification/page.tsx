import type { Metadata } from 'next';
import { EmploymentVerificationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Employment Verification',
  description:
    'Consent-based employment verification confirming employer existence, tenure, role, attendance alignment, and income records with proper authorisation.',
  alternates: {
    canonical: '/services/employment-verification',
  },
  openGraph: {
    title: `Employment Verification | ${publicEnv.agencyName}`,
    description:
      'Privacy-respecting employer, tenure, and income verification conducted with valid consent and authorisation.',
    url: '/services/employment-verification',
    type: 'article',
  },
};

export default function EmploymentVerificationPage() {
  return <EmploymentVerificationContent />;
}
