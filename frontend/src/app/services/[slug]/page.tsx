import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailView } from '@/components/sections/services';
import { getAllServices, getRelatedServices, getServiceBySlug } from '@/data/servicesData';
import { publicEnv } from '@/lib/env';

export function generateStaticParams() {
  return getAllServices().map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: `Service Not Found | ${publicEnv.agencyName}`,
    };
  }

  return {
    title: `${service.title} | ${publicEnv.agencyName}`,
    description: service.tagline,
    openGraph: {
      title: `${service.title} | ${publicEnv.agencyName}`,
      description: service.tagline,
      type: 'article',
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.relatedSlugs);

  return <ServiceDetailView service={service} relatedServices={relatedServices} />;
}
