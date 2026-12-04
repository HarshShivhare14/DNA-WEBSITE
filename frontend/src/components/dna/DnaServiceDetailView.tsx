"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Lock,
  ShieldCheck,
} from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";
import { DIGI_EASE, RevealHeading, RevealDescription } from "@/components/common/RevealAnimation";
import { DnaBreadcrumb } from "@/components/dna/DnaBreadcrumb";
import { DnaFaqAccordion } from "@/components/dna/DnaFaqAccordion";
import { ServiceIcon } from "@/components/dna/ServiceIcon";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import type { InvestigationServiceDetail } from "@/data/dna/servicesData";

export function DnaServiceDetailView({
  service,
  relatedServices,
}: {
  service: InvestigationServiceDetail;
  relatedServices: InvestigationServiceDetail[];
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen flex flex-col bg-white font-sans">
      {/* 1. Service Hero Matching Home Full-Screen Proportions */}
      <section className="relative w-full min-h-[85vh] lg:min-h-[90vh] pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden flex flex-col justify-center">
        <HeroVideoBackground
          overlayClassName="absolute inset-0 bg-white/10 sm:bg-white/5 pointer-events-none"
          bottomFadeClassName="absolute inset-x-0 bottom-0 h-32 sm:h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none"
        />

        <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10 my-auto">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.85, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: DIGI_EASE }}
              className="space-y-6 lg:col-span-7"
            >
              <DnaBreadcrumb
                items={[
                  { label: "Services", href: "/services" },
                  { label: service.title },
                ]}
              />

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#CBDDF5] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] shadow-2xs backdrop-blur-sm">
                  <ServiceIcon iconKey={service.icon} className="h-3.5 w-3.5" />
                  <span>{service.category}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B1D3A] backdrop-blur-sm">
                  <Lock className="h-3.5 w-3.5 text-[#5B7CF0]" />
                  <span>Authorised &amp; Confidential Protocol</span>
                </span>
              </div>

              <h1 className="font-editorial-serif font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#0B1D3A] tracking-[-0.02em] leading-[1.1]">
                {service.heroHeading}
              </h1>

              <p className="text-base sm:text-lg text-[#0B1D3A]/85 font-medium leading-[1.75]">
                {service.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 bg-[#0B1D3A] text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-[0_8px_24px_rgba(11,29,58,0.18)] hover:bg-[#1D2F4F] transition-all duration-200"
                >
                  <span className="w-2 h-2 rounded-full bg-[#2FE0D0] transition-transform group-hover:scale-125" />
                  <span>Request This Service</span>
                  <ArrowRight
                    size={15}
                    className="text-[#2FE0D0] transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#0B1D3A]/25 text-sm font-semibold text-[#0B1D3A] hover:bg-white/85 transition-colors backdrop-blur-xs"
                >
                  <span>All 9 Services</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.85, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.04, ease: DIGI_EASE }}
              className="lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_25px_60px_rgba(11,29,58,0.14)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/80 via-[#0B1D3A]/15 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#0B1D3A]/85 px-3.5 py-2.5 backdrop-blur-md">
                    <span className="truncate text-xs font-bold text-white">{service.title}</span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#2FE0D0]">
                      {service.category}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Detailed Service Introduction & Purpose */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 grid gap-12 lg:grid-cols-12 items-start">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3FD] border border-[#CBDDF5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Detailed Service Introduction
            </span>
            <RevealHeading
              as="h2"
              className="font-editorial-serif font-serif text-3xl sm:text-4xl font-bold text-[#0B1D3A] leading-[1.15]"
            >
              Primary-Source Verification for {service.shortTitle}
            </RevealHeading>
            <RevealDescription className="text-base text-[#1D2F4F]/85 leading-relaxed">
              {service.introduction}
            </RevealDescription>

            <div className="rounded-2xl border border-[#CBDDF5] bg-[#F8FBFF] p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                <div>
                  <p className="text-sm font-bold text-[#0B1D3A]">
                    Authorisation &amp; Confidentiality Stewardship
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#1D2F4F]/80">
                    {service.authorizationNotice}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-[#F8FBFF] p-7 sm:p-8 shadow-xs">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Purpose &amp; Domain Focus
                </span>
                <span className="w-10 h-10 rounded-xl bg-white border border-[#CBDDF5] flex items-center justify-center text-[#2563EB]">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
              </div>

              <ul className="mt-6 space-y-3.5">
                {service.purpose.map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-sm text-[#1D2F4F] sm:text-base">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  {service.domainSpotlight.eyebrow}
                </p>
                <p className="mt-1 text-base font-bold text-[#0B1D3A]">
                  {service.domainSpotlight.title}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#1D2F4F]/80">
                  {service.domainSpotlight.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Scope & Verification Points */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Scope of Investigation
            </span>
            <h2 className="font-editorial-serif font-serif mt-2 text-2xl font-bold text-[#0B1D3A]">
              Operational Boundaries &amp; Mandate
            </h2>
            <ul className="mt-6 space-y-3.5 border-t border-slate-100 pt-5">
              {service.scope.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#1D2F4F]/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-slate-200 border-t-4 border-t-[#2563EB] bg-white p-7 shadow-xs">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Verification Points
                </span>
                <h2 className="font-editorial-serif font-serif mt-1 text-2xl font-bold text-[#0B1D3A]">
                  Key Elements Verified During Assignment
                </h2>
              </div>
              <span className="w-11 h-11 rounded-xl bg-[#EAF3FD] border border-[#CBDDF5] flex items-center justify-center text-[#2563EB] shrink-0">
                <ServiceIcon iconKey={service.icon} />
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.verificationPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-3 text-sm font-medium text-[#0B1D3A]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Investigation Methodology (Dark Navy Visual Block) */}
      <section className="py-16 sm:py-20 bg-[#0B1D3A] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2FE0D0]">
              Investigation Methodology
            </span>
            <RevealHeading
              as="h2"
              className="font-editorial-serif font-serif text-3xl sm:text-4xl font-bold text-white"
            >
              Step-by-Step Verification Execution
            </RevealHeading>
            <p className="text-sm sm:text-base text-slate-300">
              Every stage follows documented protocols designed for clarity, lawful conduct, and evidentiary reliability.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.methodology.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: DIGI_EASE }}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.05] p-6"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2FE0D0]/35 bg-[#2FE0D0]/10 font-mono text-sm font-bold text-[#2FE0D0]">
                    {stage.step}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{stage.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{stage.description}</p>
                </div>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-[#2FE0D0]/45 to-transparent" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Documentation & Reporting Approach */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-[#F8FBFF] p-7">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Relevant Documentation
                </span>
                <h2 className="font-editorial-serif font-serif mt-1 text-2xl font-bold text-[#0B1D3A]">
                  Information &amp; Records Reviewed
                </h2>
              </div>
              <span className="w-10 h-10 rounded-xl bg-white border border-[#CBDDF5] flex items-center justify-center text-[#2563EB]">
                <FileSpreadsheet className="h-5 w-5" />
              </span>
            </div>

            <ul className="mt-6 space-y-3.5">
              {service.relevantDocuments.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-sm text-[#1D2F4F]/85">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Reporting Approach
              </span>
              <h2 className="font-editorial-serif font-serif text-3xl font-bold text-[#0B1D3A]">
                Objective, Source-Attributed Reporting
              </h2>
              <p className="text-sm sm:text-base text-[#1D2F4F]/80">
                Findings are compiled neutrally without speculative conclusions, separating primary
                verified records from unresolved questions.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {service.reportingProcess.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md transition-shadow"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1D3A] text-[#2FE0D0]">
                    <FileText className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0B1D3A]">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#1D2F4F]/80 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Related Services */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Related Services
              </span>
              <h2 className="font-editorial-serif font-serif mt-1 text-3xl font-bold text-[#0B1D3A]">
                Complementary Verification Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#0B1D3A]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#0B1D3A] hover:bg-[#0B1D3A] hover:text-white transition-colors shrink-0"
            >
              <span>All 9 Services</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((related) => (
              <Link
                key={related.slug}
                href={`/services/${related.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:-translate-y-1 hover:border-[#5B7CF0]/40 hover:shadow-lg transition-all"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3FD] text-[#2563EB]">
                    <ServiceIcon iconKey={related.icon} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0B1D3A] group-hover:text-[#2563EB] transition-colors">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#1D2F4F]/75 leading-relaxed">{related.tagline}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                  <span>Learn More</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Service FAQ */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Service FAQ
            </span>
            <h2 className="font-editorial-serif font-serif text-3xl font-bold text-[#0B1D3A]">
              Questions About {service.title}
            </h2>
            <p className="text-sm sm:text-base text-[#1D2F4F]/80 leading-relaxed">
              Practical guidance on authorisation scope, primary-source checks, and objective
              reporting boundaries for {service.shortTitle.toLowerCase()}.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1D3A] px-6 py-3 text-xs font-bold text-white hover:bg-[#1D2F4F] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0]" />
                <span>Ask Our Intake Desk</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DnaFaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* 8. Contact CTA */}
      <CityLandscapeSection
        title={`Need Support With ${service.title}?`}
        description="Share your jurisdiction, authorisation scope, and verification objectives with DNA Professional Investigation Agency."
      />
    </main>
  );
}
