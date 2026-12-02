import Link from "next/link";
import { AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { DnaPageHero } from "@/components/dna/DnaPageHero";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import type { LegalSectionItem } from "@/data/dna/legalContent";

export function DnaLegalDocumentView({
  breadcrumbLabel,
  eyebrow,
  title,
  summary,
  effectiveDate,
  reviewNotice,
  sections,
}: {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  effectiveDate: string;
  reviewNotice: string;
  sections: LegalSectionItem[];
}) {
  return (
    <main className="min-h-screen flex flex-col bg-white font-sans">
      <DnaPageHero
        breadcrumbs={[{ label: breadcrumbLabel }]}
        eyebrow={eyebrow}
        eyebrowIcon={<ShieldCheck className="h-3.5 w-3.5" />}
        title={title}
        description={summary}
        badgeExtra={
          <span className="rounded-full border border-[#CBDDF5] bg-white/85 px-3 py-1 font-mono text-xs text-[#0B1D3A]">
            {effectiveDate}
          </span>
        }
      />

      <section className="py-16 sm:py-20 bg-[#F8FBFF]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 px-5 py-4 text-xs sm:text-sm leading-relaxed text-amber-950">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>{reviewNotice}</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Document Sections
            </p>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="font-semibold text-[#2563EB] hover:underline">
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {sections.map((section) => (
            <div
              key={section.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-3"
            >
              <div id={section.id} className="scroll-mt-32">
                <h2 className="font-editorial-serif font-serif text-2xl font-bold text-[#0B1D3A]">
                  {section.heading}
                </h2>
              </div>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm sm:text-base text-[#1D2F4F]/85 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 border-t border-slate-100 pt-3 text-sm text-[#1D2F4F]/85">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="flex justify-end pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#0B1D3A]"
            >
              <span>Proceed to Contact Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CityLandscapeSection
        title="Need Clarification on Governance or Intake?"
        description="Contact our intake desk regarding authorised claim verification scope or enquiry handling."
      />
    </main>
  );
}
