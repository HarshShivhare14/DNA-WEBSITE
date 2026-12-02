import type { Metadata } from "next";
import LightModeHome from "./LightModeHome";
import { homepageFaqs } from "@/data/dna/homepageContent";
import { publicEnv } from "@/lib/env";
import { buildFaqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `${publicEnv.agencyName} | Independent Claim Investigation Agency`,
  description:
    "Independent insurance claim investigation and verification agency specializing in medical claims, hospital verification, motor claims, accident investigation, death claims, and field verification.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${publicEnv.agencyName} | Objective Claim Investigations`,
    description:
      "Primary-source medical, hospital, motor, and life claim investigations for insurance carriers, TPAs, and authorised institutions.",
    url: "/",
    type: "website",
  },
};

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(homepageFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LightModeHome />
    </>
  );
}
