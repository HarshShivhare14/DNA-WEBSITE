import { ServiceDetailView } from '@/components/sections/services/ServiceDetailView';
import { getRelatedServices, getServiceBySlug } from '@/data/servicesData';
import { buildFaqJsonLd, buildServiceJsonLd } from '@/lib/seo';

export function ServicePageComponent({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  if (!service) return null;

  const relatedServices = getRelatedServices(service.relatedSlugs);
  const serviceJsonLd = buildServiceJsonLd(service);
  const faqJsonLd = buildFaqJsonLd(service.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServiceDetailView service={service} relatedServices={relatedServices} />
    </>
  );
}
