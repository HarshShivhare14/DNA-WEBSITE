import type { Metadata } from "next";
import { DnaAboutView } from "@/components/dna/DnaAboutView";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `About Us | ${publicEnv.agencyName}`,
  description:
    "Learn about DNA Professional Investigation Agency's independent claim verification mandate, confidentiality controls, objective reporting, and statutory standards.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us | ${publicEnv.agencyName}`,
    description:
      "Independent field investigation, hospital corroboration, and source-attributed evidentiary reporting for insurers, TPAs, and corporate risk teams.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([{ label: "About Us", href: "/about" }]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <DnaAboutView />
    </>
  );
}
