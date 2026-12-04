import type { Metadata } from "next";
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

  return (
    <main className="min-h-screen relative flex flex-col font-sans selection:bg-[#2FE0D0]/30 selection:text-[#0B1D3A] overflow-x-clip bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Reference GetInTouch Video Hero + 3 Frosted Cards */}
      <DnaContactHero subtitle={contactPageContent.hero.subtitle} />

      {/* 2. Full-Width Reference Send Us Message Pill Form Section */}
      <section
        id="send-us-message"
        className="scroll-mt-28 py-14 sm:py-20 bg-white relative z-10"
      >
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <DnaContactForm serviceOptions={serviceOptions} />
        </div>
      </section>

      {/* 3. Intake FAQs */}
      <section className="py-16 md:py-20 px-5 sm:px-8 lg:px-12 bg-[#F4F8FD] border-t border-[#E6EEF9]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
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

      {/* Global Halden Cyan Bowl Glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[340px] bg-[#2FE0D0]/10 rounded-[100%] blur-[90px]" />
      </div>
    </main>
  );
}
