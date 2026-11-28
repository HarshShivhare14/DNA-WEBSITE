import { getAllServices } from '@/data/servicesData';

export interface SocialLinkItem {
  label: string;
  href: string;
}

export const footerQuickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/investigation-process', label: 'Investigation Process' },
  { href: '/industries', label: 'Industries' },
  { href: '/why-choose-us', label: 'Why Choose Us' },
  { href: '/contact', label: 'Contact Us' },
];

export function getFooterServiceLinks() {
  return getAllServices().map((service) => ({
    href: `/services/${service.slug}`,
    label: service.title,
  }));
}

export const footerLegalLinks = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-and-conditions', label: 'Terms & Conditions' },
];

export const footerContactDetails = {
  emailPlaceholder: 'enquiries@agency-domain.example',
  phonePlaceholder: '+91 (000) 000-0000',
  hours: 'Monday – Saturday · Business Hours',
  locationNote: 'Regional & Multi-City Field Coordination',
};

/**
 * Only returns social links when real URLs are configured via environment variables.
 */
export function getConfiguredSocialLinks(): SocialLinkItem[] {
  const candidates: Array<{ label: string; url?: string }> = [
    { label: 'LinkedIn', url: process.env.NEXT_PUBLIC_LINKEDIN_URL },
    { label: 'X (Twitter)', url: process.env.NEXT_PUBLIC_TWITTER_URL },
  ];

  return candidates
    .filter((item): item is { label: string; url: string } => {
      if (!item.url) return false;
      const trimmed = item.url.trim();
      return trimmed.startsWith('https://') || trimmed.startsWith('http://');
    })
    .map((item) => ({ label: item.label, href: item.url.trim() }));
}
