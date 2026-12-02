import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { DnaPageHero } from "@/components/dna/DnaPageHero";
import { DnaServicesCatalogClient } from "@/components/dna/DnaServicesCatalogClient";
import { DnaFaqAccordion } from "@/components/dna/DnaFaqAccordion";
import { RevealDescription, RevealHeading } from "@/components/common/RevealAnimation";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import {
  getAllServices,
  howServicesWorkSteps,
  servicesOverviewFaqs,
} from "@/data/dna/servicesData";
import { industriesWeServe } from "@/data/dna/processIndustriesWhyData";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Investigation Services | ${publicEnv.agencyName}`,
  description:
    "Explore all nine specialized claim investigation lines across medical, hospital, motor, accident, death, field, address, employment, and document verification.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Investigation Services | ${publicEnv.agencyName}`,
    description:
      "Nine dedicated claim verification services built on primary-source corroboration, lawful field conduct, and objective reporting.",
    url: "/services",
    type: "website",
  },
};

export default function ServicesOverviewPage() {
  const services = getAllServices();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([{ label: "Services", href: "/services" }]);
  const faqJsonLd = buildFaqJsonLd(servicesOverviewFaqs);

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

      {/* 1. Services Hero */}
      <DnaPageHero
        breadcrumbs={[{ label: "Services" }]}
        eyebrow="All Investigation Services"
        eyebrowIcon={<ShieldCheck className="h-3.5 w-3.5" />}
        title="Nine Dedicated Disciplines of Claim Verification."
        description="Every claim file demands targeted primary-source scrutiny. Explore our nine specialized investigation services—each backed by its own field methodology, exhibit checklist, and compliance guardrails."
        primaryAction={{ label: "Request an Enquiry", href: "/contact" }}
        secondaryAction={{ label: "View 9-Step Workflow", href: "/investigation-process" }}
      />

      {/* 2. Interactive 9-Service Catalog */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
              Service Directory
            </p>
            <RevealHeading className="text-3xl md:text-4xl font-medium tracking-tight text-[#0B1D3A]">
              Specialized Verification Across Health, Motor, Life &amp; Corporate Lines
            </RevealHeading>
          </div>

          <DnaServicesCatalogClient services={services} />
        </div>
      </section>

      {/* 3. How Assignments Work */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-[#0B1D3A] text-white">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-3">
                Referral Execution
              </p>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">
                How Investigation Referrals Move From Intake to Report
              </h2>
            </div>
            <Link
              href="/investigation-process"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors self-start lg:self-auto"
            >
              <span>Inspect Full 9-Stage Process</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howServicesWorkSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-[1.75rem] border border-white/10 bg-[#122646] p-7"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 font-mono text-sm font-bold text-[#38BDF8] mb-5">
                  {step.step}
                </span>
                <h3 className="text-lg font-medium text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries Covered Strip */}
      <section className="py-16 md:py-20 px-5 sm:px-8 lg:px-12 bg-[#F4F8FD] border-y border-[#E6EEF9]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
                Authorised Organisations
              </p>
              <RevealDescription className="text-2xl md:text-3xl font-medium text-[#0B1D3A]">
                Tailored Across Carriers, TPAs, Intermediaries &amp; Institutions
              </RevealDescription>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#0B1D3A] transition-colors"
            >
              <Compass className="h-4 w-4" />
              <span>View Sector Frameworks</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {industriesWeServe.map((sector) => (
              <Link
                key={sector.id}
                href="/industries"
                className="rounded-2xl border border-[#DCE6F5] bg-white p-5 transition-all hover:border-[#5B7CF0]/40 hover:shadow-md"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                  {sector.subtitle}
                </p>
                <h3 className="text-base font-medium text-[#0B1D3A]">{sector.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Service Overview FAQs */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
              Referral Guidance
            </p>
            <h2 className="text-3xl md:text-4xl font-medium text-[#0B1D3A]">
              Frequently Asked Questions on Verification Scope
            </h2>
          </div>

          <DnaFaqAccordion items={servicesOverviewFaqs} />
        </div>
      </section>

      {/* 6. CTA */}
      <CityLandscapeSection
        title="Need Combined Field & Institutional Verification?"
        description="Our intake coordinators scope single or bundled investigations aligned to your claim triggers and jurisdiction."
      />
    </main>
  );
}
