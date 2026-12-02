import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, Lock, Scale, ShieldCheck } from "lucide-react";
import { DnaPageHero } from "@/components/dna/DnaPageHero";
import { InsurerPortfolioSection } from "@/components/dna/InsurerPortfolioSection";
import { RevealDescription, RevealHeading } from "@/components/common/RevealAnimation";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import { aboutProfileContent } from "@/data/dna/aboutContent";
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
    <main className="min-h-screen flex flex-col bg-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. Editorial Hero */}
      <DnaPageHero
        breadcrumbs={[{ label: "About Us" }]}
        eyebrow={aboutProfileContent.hero.eyebrow}
        eyebrowIcon={<ShieldCheck className="h-3.5 w-3.5" />}
        title={aboutProfileContent.hero.headline}
        description={aboutProfileContent.hero.subtitle}
        primaryAction={{ label: "Explore Investigation Services", href: "/services" }}
        secondaryAction={{ label: "Initiate Confidential Enquiry", href: "/contact" }}
        aside={
          <div className="relative overflow-hidden rounded-[2rem] border border-[#DCE6F5] bg-white/85 p-3 shadow-[0_24px_64px_rgba(11,29,58,0.08)] backdrop-blur-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[#F4F8FD]">
              <Image
                src="/images/about-agency.jpg"
                alt="Independent investigative dossier review and case verification desk"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-3 px-2 pb-1 text-center">
              <div className="rounded-xl bg-[#F4F8FD] px-2 py-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">Neutrality</p>
                <p className="text-xs font-semibold text-[#0B1D3A] mt-0.5">Fact-Led Scope</p>
              </div>
              <div className="rounded-xl bg-[#F4F8FD] px-2 py-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">Custody</p>
                <p className="text-xs font-semibold text-[#0B1D3A] mt-0.5">Logged Exhibits</p>
              </div>
              <div className="rounded-xl bg-[#F4F8FD] px-2 py-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">Compliance</p>
                <p className="text-xs font-semibold text-[#0B1D3A] mt-0.5">Lawful Mandate</p>
              </div>
            </div>
          </div>
        }
      />

      {/* 2. Agency Introduction */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[1280px] mx-auto grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-3">
              {aboutProfileContent.introduction.eyebrow}
            </p>
            <RevealHeading className="text-3xl md:text-4xl font-medium tracking-tight text-[#0B1D3A] leading-tight">
              {aboutProfileContent.introduction.title}
            </RevealHeading>
            <RevealDescription className="mt-4 text-base text-[#0B1D3A]/85 font-medium leading-relaxed">
              {aboutProfileContent.introduction.lead}
            </RevealDescription>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {aboutProfileContent.introduction.paragraphs.map((para) => (
              <p key={para.slice(0, 28)} className="text-base text-slate-600 leading-relaxed">
                {para}
              </p>
            ))}

            <div className="grid gap-3 sm:grid-cols-3 pt-4 border-t border-[#E6EEF9]">
              {aboutProfileContent.introduction.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#DCE6F5] bg-[#F8FBFF] p-4 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <p className="text-xs font-semibold text-[#0B1D3A] leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission, Vision & Confidentiality Cards */}
      <section className="py-16 md:py-20 px-5 sm:px-8 lg:px-12 bg-[#F4F8FD] border-y border-[#E6EEF9]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mission */}
          <div className="rounded-[2rem] bg-white border border-[#DCE6F5] p-8 shadow-2xs flex flex-col justify-between">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FC] border border-[#CBDDF5] text-[#2563EB] mb-5">
                <Scale className="h-5 w-5" />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
                {aboutProfileContent.mission.eyebrow}
              </p>
              <h2 className="text-2xl font-medium text-[#0B1D3A] mb-3">
                {aboutProfileContent.mission.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {aboutProfileContent.mission.statement}
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="rounded-[2rem] bg-white border border-[#DCE6F5] p-8 shadow-2xs flex flex-col justify-between">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FC] border border-[#CBDDF5] text-[#2563EB] mb-5">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
                {aboutProfileContent.vision.eyebrow}
              </p>
              <h2 className="text-2xl font-medium text-[#0B1D3A] mb-3">
                {aboutProfileContent.vision.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {aboutProfileContent.vision.statement}
              </p>
            </div>
          </div>

          {/* Governance Summary */}
          <div className="rounded-[2rem] bg-[#0B1D3A] text-white border border-white/10 p-8 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-[#38BDF8] mb-5">
                <Lock className="h-5 w-5" />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
                {aboutProfileContent.confidentiality.eyebrow}
              </p>
              <h2 className="text-2xl font-medium text-white mb-3">
                {aboutProfileContent.confidentiality.title}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {aboutProfileContent.confidentiality.summary}
              </p>
            </div>
            <Link
              href="/privacy-policy"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors"
            >
              <span>Read Privacy & Data Governance</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Approach & Objective Reporting Split */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[1280px] mx-auto grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
                {aboutProfileContent.approach.eyebrow}
              </p>
              <RevealHeading className="text-3xl md:text-4xl font-medium tracking-tight text-[#0B1D3A] leading-tight">
                {aboutProfileContent.approach.title}
              </RevealHeading>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {aboutProfileContent.approach.lead}
              </p>
            </div>

            <div className="space-y-4">
              {aboutProfileContent.approach.steps.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-[#DCE6F5] bg-[#F8FBFF] p-5 flex items-start gap-4"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1D3A] text-xs font-bold text-white">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#0B1D3A]">{step.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] border border-[#DCE6F5] shadow-[0_20px_50px_rgba(11,29,58,0.08)]">
              <Image
                src="/images/about-approach.jpg"
                alt="Editorial review of verified claim evidence and chronological timelines"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-[2rem] border border-[#DCE6F5] bg-[#EEF5FC] p-7">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-2">
                <FileCheck2 className="h-4 w-4" />
                <span>{aboutProfileContent.objectiveReporting.eyebrow}</span>
              </div>
              <h3 className="text-xl font-medium text-[#0B1D3A] mb-2">
                {aboutProfileContent.objectiveReporting.title}
              </h3>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                {aboutProfileContent.objectiveReporting.lead}
              </p>
              <ul className="space-y-2.5">
                {aboutProfileContent.objectiveReporting.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#0B1D3A]">
                    <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Values & Practice Standards */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-[#0B1D3A] text-white">
        <div className="max-w-[1280px] mx-auto space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-3">
                Operating Principles
              </p>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">
                Core Values &amp; Evidentiary Standards
              </h2>
            </div>
            <Link
              href="/why-choose-us"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors self-start lg:self-auto"
            >
              <span>Explore Why Insurers Trust Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutProfileContent.coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-white/10 bg-[#122646] p-6"
              >
                <h3 className="text-lg font-medium text-white mb-2">{value.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10">
            <h3 className="text-xl font-medium text-white mb-6">
              Mandatory Field &amp; Reporting Standards
            </h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {aboutProfileContent.standards.map((std) => (
                <div
                  key={std.code}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <span className="inline-block rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#38BDF8] mb-3">
                    {std.code}
                  </span>
                  <h4 className="text-base font-medium text-white mb-1.5">{std.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{std.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutProfileContent.confidentiality.commitments.map((item) => (
              <div key={item.title} className="rounded-xl bg-[#0F2344] border border-white/10 p-5">
                <p className="text-sm font-semibold text-[#38BDF8] mb-1.5">{item.title}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 10 Empanelled Insurers & TPAs */}
      <InsurerPortfolioSection variant="light" />

      {/* 7. Bottom CTA */}
      <CityLandscapeSection
        title={aboutProfileContent.cta.title}
        description={aboutProfileContent.cta.description}
      />
    </main>
  );
}
