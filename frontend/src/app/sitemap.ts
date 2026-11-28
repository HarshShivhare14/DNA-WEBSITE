import type { MetadataRoute } from 'next';
import { getAllServices } from '@/data/servicesData';
import { publicEnv } from '@/lib/env';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = publicEnv.siteUrl.replace(/\/+$/, '');
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/process',
    '/industries',
    '/why-choose-us',
    '/contact',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/services' || route === '/contact' ? 0.9 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = getAllServices().map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticEntries, ...serviceEntries];
}
