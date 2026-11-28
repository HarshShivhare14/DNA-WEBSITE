import type { Metadata } from 'next';
import { HospitalVerificationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Hospital Verification',
  description:
    'On-site hospital verification covering physical premises existence, bed and ICU/OT infrastructure, admission information, and authorised institutional records.',
  alternates: {
    canonical: '/services/hospital-verification',
  },
  openGraph: {
    title: `Hospital Verification | ${publicEnv.agencyName}`,
    description:
      'Physical site checks confirming hospital existence, clinical setup, admission registers, and provider credentials.',
    url: '/services/hospital-verification',
    type: 'article',
  },
};

export default function HospitalVerificationPage() {
  return <HospitalVerificationContent />;
}
