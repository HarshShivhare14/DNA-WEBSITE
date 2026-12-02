import type { Metadata } from "next";
import { Clock3, Lock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { DnaPageHero } from "@/components/dna/DnaPageHero";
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

  const detailIcons = [MapPin, Phone, Mail, Clock3];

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

      {/* 1. Contact Hero */}
      <DnaPageHero
        breadcrumbs={[{ label: "Contact Us" }]}
        eyebrow={contactPageContent.hero.eyebrow}
        eyebrowIcon={<Lock className="h-3.5 w-3.5" />}
        title={contactPageContent.hero.headline}
        description={contactPageContent.hero.subtitle}
      />

      {/* 2. Intake Form & Contact Channels */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[1280px] mx-auto grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Intake Guidance & Placeholder Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B7CF0] mb-2">
                {contactPageContent.introduction.eyebrow}
              </p>
              <h2 className="text-2xl md:text-3xl font-medium text-[#0B1D3A] leading-tight">
                {contactPageContent.introduction.title}
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {contactPageContent.introduction.description}
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-amber-200 bg-amber-50/70 p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{contactPageContent.dataMinimizationNotice.title}</span>
              </div>
              <p className="text-xs text-amber-900/90 leading-relaxed">
                {contactPageContent.dataMinimizationNotice.body}
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#DCE6F5] bg-[#F8FBFF] p-7 space-y-5">
              <div>
                <h3 className="text-lg font-medium text-[#0B1D3A]">
                  {contactPageContent.details.heading}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {contactPageContent.details.description}
                </p>
              </div>

              <div className="space-y-4">
                {contactPageContent.details.items.map((item, idx) => {
                  const Icon = detailIcons[idx % detailIcons.length];
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#E6EEF9] bg-white p-4 flex items-start gap-3.5"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF5FC] text-[#2563EB]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B7CF0]">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-[#0B1D3A] mt-0.5">{item.value}</p>
                        <p className="text-xs text-slate-500 mt-0.5 leading-snug">{item.note}</p>
                      </div>
                    </div>
                  );
                })}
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
            <h2 className="text-3xl md:text-4xl font-medium text-[#0B1D3A]">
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
