import type { Metadata } from "next";
import { DnaLegalDocumentView } from "@/components/dna/DnaLegalDocumentView";
import { privacyPolicyContent } from "@/data/dna/legalContent";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Privacy Policy | ${publicEnv.agencyName}`,
  description:
    "Read how DNA Professional Investigation Agency collects, handles, safeguards, and retains business enquiry contact information.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `Privacy Policy | ${publicEnv.agencyName}`,
    description:
      "Data minimization, confidentiality safeguards, and retention practices for public enquiry submissions.",
    url: "/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: "Privacy Policy", href: "/privacy-policy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <DnaLegalDocumentView
        breadcrumbLabel="Privacy Policy"
        eyebrow={privacyPolicyContent.eyebrow}
        title={privacyPolicyContent.title}
        summary={privacyPolicyContent.summary}
        effectiveDate={privacyPolicyContent.effectiveDate}
        reviewNotice={privacyPolicyContent.reviewNotice}
        sections={privacyPolicyContent.sections}
      />
    </>
  );
}
