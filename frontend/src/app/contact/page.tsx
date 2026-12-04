import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, ShieldAlert, ShieldCheck } from "lucide-react";
import { DnaContactHero } from "@/components/dna/DnaContactHero";
import { DnaContactForm } from "@/components/dna/DnaContactForm";
import { DnaFaqAccordion } from "@/components/dna/DnaFaqAccordion";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import { contactPageContent } from "@/data/dna/contactContent";
import { getAllServices } from "@/data/dna/servicesData";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Contact Us | ${publicEnv.agencyName}`,
  description:
    "Initiate a confidential business verification enquiry with DNA Professional Investigation Agency for claim investigation scoping across health, life, motor, and corporate lines.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact Us | ${publicEnv.agencyName}`,
    description:
      "Confidential intake desk for insurance companies, Third Party Administrators, intermediaries, and corporate risk holders.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  const serviceOptions = getAllServices().map((service) => ({
    slug: service.slug,
    title: service.title,
  }));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { label: "Contact Us", href: "/contact" },
  ]);
  const faqJsonLd = buildFaqJsonLd(contactPageContent.faqs);
  const deskHours = contactPageContent.details.items[3];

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

      {/* 1. Reference-Style Contact Video Hero + 3 Channel Cards */}
      <DnaContactHero
        eyebrow={contactPageContent.hero.eyebrow}
        subtitle={contactPageContent.hero.subtitle}
      />

      {/* 2. Confidential Intake Form & Authorised Channel Guidance */}
      <section
        id="send-us-message"
        className="scroll-mt-28 py-14 md:py-20 px-5 sm:px-8 lg:px-12 bg-white border-t border-[#E6EEF9]"
      >
        <div className="max-w-[1280px] mx-auto grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Intake Guidance & Protocol Checklist */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
                {contactPageContent.introduction.eyebrow}
              </p>
              <h2 className="font-editorial-serif font-serif text-3xl md:text-4xl font-bold text-[#0B1D3A] leading-tight">
                {contactPageContent.introduction.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {contactPageContent.introduction.description}
              </p>
            </div>

            {deskHours && (
              <div className="rounded-2xl border border-[#DCE6F5] bg-[#F8FBFF] p-5 flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FC] text-[#2563EB]">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B7CF0]">
                    {deskHours.label}
                  </p>
                  <p className="text-sm font-semibold text-[#0B1D3A] mt-0.5">{deskHours.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">{deskHours.note}</p>
                </div>
              </div>
            )}

            <div className="rounded-[1.75rem] border border-amber-200 bg-amber-50/75 p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{contactPageContent.dataMinimizationNotice.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                {contactPageContent.dataMinimizationNotice.body}
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#DCE6F5] bg-[#F8FBFF] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1D3A]">
                <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
                <span>Before Submitting an Assignment Enquiry</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>Unique intake reference number generated automatically upon submission</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>Conflict-of-interest screening conducted prior to formal file acceptance</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>Protected records accepted offline only after client authorisation confirmation</span>
                </li>
              </ul>
              <div className="pt-2 border-t border-[#E6EEF9]">
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#0B1D3A]"
                >
                  <span>Read Data Governance Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Business Enquiry Form */}
          <div className="lg:col-span-7">
            <DnaContactForm serviceOptions={serviceOptions} />
          </div>
        </div>
      </section>

      {/* 3. Intake FAQs */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-[#F4F8FD] border-t border-[#E6EEF9]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
              Intake Questions
            </p>
            <h2 className="font-editorial-serif font-serif text-3xl md:text-4xl font-bold text-[#0B1D3A]">
              How Confidential Enquiries Are Handled
            </h2>
          </div>

          <DnaFaqAccordion items={contactPageContent.faqs} />
        </div>
      </section>

      {/* 4. CTA */}
      <CityLandscapeSection
        title="Explore Our Nine Specialized Investigation Services"
        description="Review scope checklists, primary-source methodologies, and compliance frameworks across all lines of claim verification."
        primaryLabel="Browse All Services"
        primaryHref="/services"
      />
    </main>
  );
}
