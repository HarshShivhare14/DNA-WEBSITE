import type { MetadataRoute } from 'next';
import { getAllServices } from '@/data/servicesData';
import { publicEnv } from '@/lib/env';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = publicEnv.siteUrl.replace(/\/+$/, '');
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/investigation-process',
    '/industries',
    '/why-choose-us',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority:
      route === ''
        ? 1
        : route === '/services' || route === '/contact'
          ? 0.9
          : route === '/privacy-policy' || route === '/terms-and-conditions'
            ? 0.5
            : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = getAllServices().map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticEntries, ...serviceEntries];
}
