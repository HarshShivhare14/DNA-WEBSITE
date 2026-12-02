import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import { DnaPageHero } from "@/components/dna/DnaPageHero";
import DnaVerticalsShowcaseSection from "@/components/dna/DnaVerticalsShowcaseSection";
import { InsurerPortfolioSection } from "@/components/dna/InsurerPortfolioSection";
import { RevealHeading } from "@/components/common/RevealAnimation";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import {
  industriesWeServe,
  industrySpecificRequirements,
} from "@/data/dna/processIndustriesWhyData";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Industries & Empanelled Insurers | ${publicEnv.agencyName}`,
  description:
    "Discover the 10 active insurers & TPAs and five core institutional sectors served by DNA Professional Investigation Agency across health, life, motor, and corporate lines.",
  alternates: { canonical: "/industries" },
  openGraph: {
    title: `Industries & Empanelled Insurers | ${publicEnv.agencyName}`,
    description:
      "Claim verification mandates tailored for health insurers, TPAs, motor carriers, life insurers, intermediaries, and corporate risk desks.",
    url: "/industries",
    type: "website",
  },
};

export default function IndustriesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: "Industries", href: "/industries" },
  ]);

  return (
    <main className="min-h-screen flex flex-col bg-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. Hero */}
      <DnaPageHero
        breadcrumbs={[{ label: "Industries" }]}
        eyebrow="Industries & Institutional Clients"
        eyebrowIcon={<Building2 className="h-3.5 w-3.5" />}
        title="Trusted Verification Across Leading Insurers, TPAs & Risk Holders."
        description="We partner exclusively with authorised claim stakeholders—delivering sector-specific field investigations, hospital corroborations, and evidentiary dossiers aligned with statutory governance."
        primaryAction={{ label: "Discuss Coverage & Scope", href: "/contact" }}
        secondaryAction={{ label: "View All 9 Services", href: "/services" }}
      />

      {/* 2. Interactive Expanding Verticals Showcase */}
      <DnaVerticalsShowcaseSection />

      {/* 3. All 10 Active Empanelled Companies */}
      <InsurerPortfolioSection variant="light" showIndustriesLink={false} />

      {/* 3. Five Institutional Sectors */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-white border-t border-[#E6EEF9]">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
              Sector Mandates
            </p>
            <RevealHeading className="text-3xl md:text-4xl font-medium tracking-tight text-[#0B1D3A]">
              Five Institutional Pillars We Support
            </RevealHeading>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {industriesWeServe.map((sector) => (
              <div
                key={sector.id}
                className="flex flex-col overflow-hidden rounded-[2rem] border border-[#DCE6F5] bg-[#F8FBFF] shadow-2xs"
              >
                <div className="relative h-48 w-full bg-[#EEF5FC]">
                  <Image
                    src={sector.imageSrc}
                    alt={sector.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 p-7 flex flex-col justify-between space-y-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                      {sector.subtitle}
                    </p>
                    <h3 className="text-xl font-medium text-[#0B1D3A] mb-2.5">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {sector.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-[#E6EEF9] pt-4">
                    {sector.focusAreas.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-[#0B1D3A]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sector Governance & Scope Frameworks */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-[#0B1D3A] text-white">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-3">
                <ShieldCheck className="h-4 w-4" />
                <span>Sector Frameworks</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">
                Authorisation Basis &amp; Deliverable Alignment by Line
              </h2>
            </div>
            <Link
              href="/investigation-process"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors self-start lg:self-auto"
            >
              <span>Review 9-Stage Workflow</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {industrySpecificRequirements.map((req) => (
              <div
                key={req.sector}
                className="rounded-[2rem] border border-white/10 bg-[#122646] p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-medium text-white">{req.sector}</h3>

                  <div className="grid gap-3 text-sm">
                    <div className="rounded-xl bg-[#0B1D3A]/60 border border-white/10 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8] mb-1">
                        Authorisation Basis
                      </p>
                      <p className="text-slate-200 text-xs leading-relaxed">
                        {req.authorisationBasis}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#0B1D3A]/60 border border-white/10 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8] mb-1">
                        Typical Verification Scope
                      </p>
                      <p className="text-slate-200 text-xs leading-relaxed">{req.typicalScope}</p>
                    </div>
                    <div className="rounded-xl bg-[#0B1D3A]/60 border border-white/10 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8] mb-1">
                        Evidentiary Report Focus
                      </p>
                      <p className="text-slate-200 text-xs leading-relaxed">{req.reportFocus}</p>
                    </div>
                  </div>
                </div>

                <Link
                  href={req.recommendedServiceSlug}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors"
                >
                  <span>Primary Service: {req.recommendedServiceLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA */}
      <CityLandscapeSection
        title="Discuss Regional Claim Verification Support"
        description="Connect with our coordination desk to discuss SLA workflows, multi-line referral coverage, or sector documentation requirements."
      />
    </main>
  );
}
