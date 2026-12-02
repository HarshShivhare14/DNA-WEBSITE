import type { Metadata } from "next";
import { DnaLegalDocumentView } from "@/components/dna/DnaLegalDocumentView";
import { termsConditionsContent } from "@/data/dna/legalContent";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${publicEnv.agencyName}`,
  description:
    "Review the Terms and Conditions governing informational use and business enquiry submissions on DNA Professional Investigation Agency.",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: `Terms & Conditions | ${publicEnv.agencyName}`,
    description:
      "Website governance, service description boundaries, enquiry terms, and confidentiality limitations.",
    url: "/terms-and-conditions",
    type: "website",
  },
};

export default function TermsConditionsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <DnaLegalDocumentView
        breadcrumbLabel="Terms & Conditions"
        eyebrow={termsConditionsContent.eyebrow}
        title={termsConditionsContent.title}
        summary={termsConditionsContent.summary}
        effectiveDate={termsConditionsContent.effectiveDate}
        reviewNotice={termsConditionsContent.reviewNotice}
        sections={termsConditionsContent.sections}
      />
    </>
  );
}
