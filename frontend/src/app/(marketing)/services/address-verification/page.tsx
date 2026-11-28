import type { Metadata } from 'next';
import { AddressVerificationContent } from '@/components/sections/services/pages';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Address Verification',
  description:
    'Physical residential and business address verification confirming premises existence, current occupancy status, and jurisdictional accuracy.',
  alternates: {
    canonical: '/services/address-verification',
  },
  openGraph: {
    title: `Address Verification | ${publicEnv.agencyName}`,
    description:
      'On-site residential and commercial occupancy verification with exterior photographic exhibits.',
    url: '/services/address-verification',
    type: 'article',
  },
};

export default function AddressVerificationPage() {
  return <AddressVerificationContent />;
}
