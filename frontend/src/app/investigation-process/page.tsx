import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, ShieldCheck } from "lucide-react";
import { DnaPageHero } from "@/components/dna/DnaPageHero";
import { DnaProcessTimeline } from "@/components/dna/DnaProcessTimeline";
import { DnaFaqAccordion } from "@/components/dna/DnaFaqAccordion";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import { investigationTimelineSteps, processFaqs } from "@/data/dna/processIndustriesWhyData";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Investigation Process | ${publicEnv.agencyName}`,
  description:
    "Discover our nine-stage claim investigation methodology—from referral intake and authorisation verification to field evidence gathering, quality audit, and report delivery.",
  alternates: { canonical: "/investigation-process" },
  openGraph: {
    title: `Investigation Process | ${publicEnv.agencyName}`,
    description:
      "Transparent, milestone-tracked verification workflow built for compliance review and defensible claims outcomes.",
    url: "/investigation-process",
    type: "website",
  },
};

export default function InvestigationProcessPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: "Investigation Process", href: "/investigation-process" },
  ]);
  const faqJsonLd = buildFaqJsonLd(processFaqs);

  return (
    <main className="min-h-screen flex flex-col bg-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Hero (Full-Screen Editorial Video Hero Matching Home) */}
      <DnaPageHero
        breadcrumbs={[{ label: "Investigation Process" }]}
        eyebrow="Methodology & Governance"
        eyebrowIcon={<ClipboardCheck className="h-3.5 w-3.5" />}
        title="Nine Structured Stages From Intake to Handover."
        description="Every claim investigation follows a documented governance sequence so claims adjusters, SIU teams, and counsel receive neutral, source-attributed reports without ambiguity."
        primaryAction={{ label: "Initiate Confidential Enquiry", href: "/contact" }}
        secondaryAction={{ label: "Browse All 9 Services", href: "/services" }}
      />

      {/* 1.5 Three Control Phases Strip */}
      <section className="py-10 px-5 sm:px-8 lg:px-12 bg-white border-b border-[#E6EEF9]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4">
            <ShieldCheck className="h-4 w-4" />
            <span>Three Control Phases Across All Assignments</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                phase: "Phase I · Steps 01–03",
                label: "Intake, Conflict Screening & Authorisation",
              },
              {
                phase: "Phase II · Steps 04–07",
                label: "Field Deployment, Corroboration & Exhibit Logging",
              },
              {
                phase: "Phase III · Steps 08–09",
                label: "Internal Quality Audit & Exclusive Client Handover",
              },
            ].map((item) => (
              <div
                key={item.phase}
                className="rounded-2xl border border-[#DCE6F5] bg-[#F8FBFF] px-5 py-4"
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  {item.phase}
                </p>
                <p className="text-sm font-semibold text-[#0B1D3A] mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive 9-Stage Dark Navy Timeline Showcase */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-[#0B1D3A] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 w-[560px] h-[260px] rounded-full bg-[#2FE0D0]/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 w-[480px] h-[240px] rounded-full bg-[#5B7CF0]/12 blur-[120px]"
        />

        <div className="max-w-[1280px] mx-auto relative z-10">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2FE0D0] mb-2">
              End-to-End Execution
            </p>
            <h2 className="font-editorial-serif font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
              Step-by-Step Verification Workflow
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Filter by operational phase or walk chronologically through all nine stages of our field and documentation protocol.
            </p>
          </div>

          <DnaProcessTimeline steps={investigationTimelineSteps} />
        </div>
      </section>

      {/* 3. Report Neutrality & Delivery Commitment */}
      <section className="py-16 md:py-20 px-5 sm:px-8 lg:px-12 bg-[#EEF5FC] border-y border-[#DCE6F5]">
        <div className="max-w-[1280px] mx-auto grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              Evidentiary Independence
            </p>
            <h2 className="text-3xl md:text-4xl font-medium text-[#0B1D3A]">
              Balanced Reporting Built for Scrutiny &amp; Fair Settlement
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We do not presume claims to be invalid. Field verification substantiates legitimate claims as decisively as it identifies discrepancies, giving claims committees complete factual clarity.
            </p>
          </div>

          <div className="lg:col-span-5 grid gap-3">
            {[
              "Verified primary records separated clearly from witness statements",
              "Zero contingency fees—outcomes never influence reporting",
              "Direct delivery strictly to the designated authorised mandate holder",
            ].map((point) => (
              <div
                key={point}
                className="rounded-2xl border border-[#CBDDF5] bg-white px-5 py-4 flex items-start gap-3 shadow-2xs"
              >
                <CheckCircle2 className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-[#0B1D3A]">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process FAQs */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
                Process Clarifications
              </p>
              <h2 className="text-3xl md:text-4xl font-medium text-[#0B1D3A]">
                Workflow &amp; Reporting FAQs
              </h2>
            </div>
            <Link
              href="/why-choose-us"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#0B1D3A]"
            >
              <span>See Quality Standards</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <DnaFaqAccordion items={processFaqs} />
        </div>
      </section>

      {/* 5. CTA */}
      <CityLandscapeSection
        title="Ready to Assign a Claim Verification File?"
        description="Submit an initial scoping enquiry to confirm jurisdiction coverage, authorisation documentation, and reporting deliverables."
      />
    </main>
  );
}
