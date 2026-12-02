import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { DnaPageHero } from "@/components/dna/DnaPageHero";
import { InsurerPortfolioSection } from "@/components/dna/InsurerPortfolioSection";
import { RevealHeading } from "@/components/common/RevealAnimation";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import { whyChooseUsPillars } from "@/data/dna/processIndustriesWhyData";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Why Choose Us | ${publicEnv.agencyName}`,
  description:
    "Explore why insurers, TPAs, and corporate risk desks partner with DNA Professional Investigation Agency for objective, confidential, and source-attributed claim investigations.",
  alternates: { canonical: "/why-choose-us" },
  openGraph: {
    title: `Why Choose Us | ${publicEnv.agencyName}`,
    description:
      "Structured nine-stage investigation governance, discreet field conduct, and zero-contingency factual reporting.",
    url: "/why-choose-us",
    type: "website",
  },
};

export default function WhyChooseUsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: "Why Choose Us", href: "/why-choose-us" },
  ]);

  return (
    <main className="min-h-screen flex flex-col bg-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. Hero */}
      <DnaPageHero
        breadcrumbs={[{ label: "Why Choose Us" }]}
        eyebrow="Agency Standards"
        eyebrowIcon={<ShieldCheck className="h-3.5 w-3.5" />}
        title="Disciplined Field Verification Built to Withstand Formal Scrutiny."
        description="Claims decisions affect real policyholders, insurers, and institutions. We anchor every engagement in neutral fact-finding, documented chain of custody, and strict confidentiality."
        primaryAction={{ label: "Explore Investigation Process", href: "/investigation-process" }}
        secondaryAction={{ label: "Request an Enquiry", href: "/contact" }}
      />

      {/* 2. Six Core Differentiator Pillars */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
              Six Quality Pillars
            </p>
            <RevealHeading className="text-3xl md:text-4xl font-medium tracking-tight text-[#0B1D3A]">
              How We Uphold Evidentiary Reliability
            </RevealHeading>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUsPillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="rounded-[2rem] border border-[#DCE6F5] bg-[#F8FBFF] p-8 flex flex-col justify-between space-y-5"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1D3A] font-mono text-sm font-bold text-white mb-5">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-medium text-[#0B1D3A] mb-3">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{pillar.summary}</p>
                </div>

                <div className="rounded-xl border border-[#DCE6F5] bg-white p-4 text-xs text-[#0B1D3A]/85 leading-relaxed flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{pillar.practiceDetail}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1D3A] px-6 py-3 text-sm font-medium text-white hover:bg-[#14305F] transition-colors"
            >
              <span>Inspect All 9 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-[#F4F8FD] px-6 py-3 text-sm font-medium text-[#0B1D3A] hover:bg-[#EEF5FC] transition-colors"
            >
              <span>Read Agency Profile</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Active Empanelments */}
      <InsurerPortfolioSection variant="dark" />

      {/* 4. CTA */}
      <CityLandscapeSection
        title="Need Reliable Primary-Source Field Corroboration?"
        description="Speak with our intake coordination desk to review referral requirements, reporting structure, and coverage jurisdiction."
      />
    </main>
  );
}
