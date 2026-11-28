export interface PrimaryNavItem {
  href: string;
  label: string;
  hasDropdown?: boolean;
}

export const primaryNavLinks: PrimaryNavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services', hasDropdown: true },
  { href: '/investigation-process', label: 'Investigation Process' },
  { href: '/industries', label: 'Industries' },
  { href: '/contact', label: 'Contact Us' },
];
