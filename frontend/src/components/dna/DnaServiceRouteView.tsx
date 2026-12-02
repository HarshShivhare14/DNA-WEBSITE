import { notFound } from "next/navigation";
import { DnaServiceDetailView } from "@/components/dna/DnaServiceDetailView";
import { getRelatedServices, getServiceBySlug } from "@/data/dna/servicesData";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "@/lib/seo";

export function DnaServiceRouteView({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.relatedSlugs);
  const serviceJsonLd = buildServiceJsonLd(service);
  const faqJsonLd = buildFaqJsonLd(service.faqs);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: "Services", href: "/services" },
    { label: service.title, href: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <DnaServiceDetailView service={service} relatedServices={relatedServices} />
    </>
  );
}
