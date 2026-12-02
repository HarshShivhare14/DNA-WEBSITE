import type { Metadata } from "next";
import type { FaqEntry } from "@/data/dna/homepageContent";
import { getServiceBySlug, type InvestigationServiceDetail } from "@/data/dna/servicesData";
import { publicEnv } from "@/lib/env";

export function buildServiceMetadata(slug: string): Metadata {
  const service = getServiceBySlug(slug);
  if (!service) {
    return {
      title: `Investigation Service | ${publicEnv.agencyName}`,
    };
  }

  return {
    title: `${service.title} | ${publicEnv.agencyName}`,
    description: service.tagline,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${publicEnv.agencyName}`,
      description: service.tagline,
      url: `/services/${service.slug}`,
      type: "website",
      images: [{ url: service.imageSrc, alt: service.imageAlt }],
    },
  };
}

export function buildOrganizationJsonLd() {
  const baseUrl = publicEnv.siteUrl.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: publicEnv.agencyName,
    url: baseUrl,
    description:
      "Independent claim investigation and verification agency serving insurance carriers, intermediaries, Third Party Administrators, and corporate risk teams.",
    serviceType: "Insurance Claim Investigation & Verification",
  };
}

export function buildServiceJsonLd(service: InvestigationServiceDetail) {
  const baseUrl = publicEnv.siteUrl.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.tagline,
    serviceType: service.category,
    provider: {
      "@type": "ProfessionalService",
      name: publicEnv.agencyName,
      url: baseUrl,
    },
    url: `${baseUrl}/services/${service.slug}`,
  };
}

export function buildFaqJsonLd(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ label: string; href?: string }>) {
  const baseUrl = publicEnv.siteUrl.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.label,
        ...(item.href ? { item: `${baseUrl}${item.href}` } : {}),
      })),
    ],
  };
}
