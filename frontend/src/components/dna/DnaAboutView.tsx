"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Eye,
  FileCheck2,
  Gem,
  Layers,
  Lock,
  Rocket,
  Scale,
  ShieldCheck,
} from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";
import { DnaBreadcrumb } from "@/components/dna/DnaBreadcrumb";
import { DnaLeadershipSection } from "@/components/dna/DnaLeadershipSection";
import { InsurerPortfolioSection } from "@/components/dna/InsurerPortfolioSection";
import CityLandscapeSection from "@/components/CityLandscapeSection";
import {
  DIGI_EASE,
  RevealDescription,
  RevealHeading,
} from "@/components/common/RevealAnimation";
import { aboutProfileContent } from "@/data/dna/aboutContent";

const statsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.05,
      staggerChildren: 0.08,
    },
  },
};

const statCardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: DIGI_EASE },
  },
};

function StatCard({
  icon,
  label,
  value,
  shouldReduceMotion,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  shouldReduceMotion?: boolean | null;
}) {
  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : statCardVariants}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -5,
              scale: 1.025,
              transition: { duration: 0.22, ease: "easeOut" },
            }
      }
      className="group relative bg-white/85 hover:bg-white backdrop-blur-md rounded-2xl p-5 text-center shadow-[0_4px_20px_rgba(11,29,58,0.03)] hover:shadow-[0_16px_36px_rgba(37,99,235,0.14)] border border-slate-200/80 hover:border-[#3B82F6]/45 transition-colors duration-300 cursor-default overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#2FE0D0]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#5B7CF0]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-[#2FE0D0]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="relative flex justify-center mb-2.5">
        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-50/80 group-hover:border-blue-200/70 transition-all duration-300 shadow-2xs">
          {icon}
        </div>
      </div>

      <p className="relative text-[11px] font-semibold text-slate-500 uppercase tracking-wider group-hover:text-slate-600 transition-colors duration-300">
        {label}
      </p>
      <p className="relative text-xl sm:text-2xl font-black text-[#0B1D3A] group-hover:text-[#2563EB] transition-colors duration-300 mt-1">
        {value}
      </p>
    </motion.div>
  );
}

function InfoCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group relative flex flex-col p-8 sm:p-9 lg:p-10 rounded-3xl bg-[#EAF3FD] hover:bg-white active:bg-white text-[#0B1D3A] border-2 border-[#3B82F6]/30 hover:border-[#2563EB] active:border-[#2563EB] shadow-[0_10px_30px_rgba(11,29,58,0.06)] hover:shadow-[0_20px_45px_rgba(37,99,235,0.12)] hover:-translate-y-1.5 active:-translate-y-0.5 transition-all duration-300 ease-out cursor-default text-center h-full">
      <div className="mx-auto mb-6 w-16 h-16 flex items-center justify-center rounded-2xl bg-white group-hover:bg-[#EAF3FD] text-[#0B1D3A] group-hover:text-[#1D4ED8] border border-[#3B82F6]/25 group-hover:border-[#2563EB]/40 transition-all duration-300 shadow-xs shrink-0">
        {icon}
      </div>
      <h3 className="text-2xl sm:text-[26px] font-bold font-editorial-serif font-serif text-[#0B1D3A] mb-3.5 tracking-tight transition-colors duration-300">
        {title}
      </h3>
      <p className="text-sm sm:text-[15.5px] text-[#1D2F4F]/85 group-hover:text-[#1D2F4F]/95 leading-[1.8] font-sans font-medium transition-colors duration-300 flex-grow">
        {description}
      </p>
    </div>
  );
}

export function DnaAboutView() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen relative flex flex-col font-sans selection:bg-[#2FE0D0]/30 selection:text-[#0B1D3A] overflow-x-hidden bg-white">
      {/* 1. Reference Editorial Video Hero Matching Home Proportions */}
      <section className="relative w-full min-h-[85vh] lg:min-h-[90vh] pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden flex flex-col justify-center">
        <HeroVideoBackground
          overlayClassName="absolute inset-0 bg-white/10 sm:bg-white/5 pointer-events-none"
          bottomFadeClassName="absolute inset-x-0 bottom-0 h-32 sm:h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none"
        />

        <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10 my-auto">
          <div className="mb-4">
            <DnaBreadcrumb items={[{ label: "About Us" }]} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
            {/* LEFT: MAIN EDITORIAL SERIF HEADLINE */}
            <motion.div
              className="lg:col-span-6 flex flex-col justify-start text-left"
              initial={shouldReduceMotion ? false : { opacity: 0.85, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: DIGI_EASE }}
            >
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/85 border border-[#CBDDF5] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] shadow-2xs backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{aboutProfileContent.hero.eyebrow}</span>
              </div>

              <h1 className="font-editorial-serif font-serif text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[3.85rem] xl:text-[4.35rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.1] text-left">
                <span className="font-normal block">Independent Claim</span>
                <span className="font-normal block">Verification Built on</span>
                <span className="font-bold block sm:whitespace-nowrap">Factual Precision</span>
              </h1>
            </motion.div>

            {/* RIGHT: AGENCY SUMMARY & CTAS */}
            <motion.div
              className="lg:col-span-6 flex flex-col justify-start text-left pt-2 sm:pt-4 lg:pt-[165px] xl:pt-[185px]"
              initial={shouldReduceMotion ? false : { opacity: 0.85, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.05, ease: DIGI_EASE }}
            >
              <p className="font-sans text-[15.5px] sm:text-[16px] lg:text-[16.5px] text-[#0B1D3A] font-semibold leading-[1.75] sm:leading-[1.8] tracking-[0.005em] w-full max-w-[620px] mb-8 text-left">
                {aboutProfileContent.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 bg-[#0B1D3A] text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm font-semibold shadow-[0_8px_24px_rgba(11,29,58,0.18)] hover:bg-[#1D2F4F] hover:shadow-xl transition-all duration-200"
                >
                  <span className="w-2 h-2 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-125" />
                  <span>Partner With Us</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 text-[#2FE0D0] group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full border border-[#0B1D3A]/25 text-sm font-semibold text-[#0B1D3A] hover:bg-white/80 transition-colors backdrop-blur-xs cursor-pointer"
                >
                  <span>Explore 9 Services</span>
                  <ChevronRight size={15} className="text-[#0B1D3A]/60" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1.5 Six Halden Minimal Hover-Glow Cards */}
      <section className="py-10 sm:py-12 px-5 sm:px-8 lg:px-12 bg-white border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            variants={shouldReduceMotion ? undefined : statsContainerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
          >
            <StatCard
              icon={<Layers className="w-5 h-5 text-[#2563EB]" />}
              label="Services"
              value="9"
              shouldReduceMotion={shouldReduceMotion}
            />
            <StatCard
              icon={<Building2 className="w-5 h-5 text-[#0B1D3A]" />}
              label="Insurers & TPAs"
              value="10"
              shouldReduceMotion={shouldReduceMotion}
            />
            <StatCard
              icon={<ClipboardCheck className="w-5 h-5 text-[#2FE0D0]" />}
              label="Process Stages"
              value="9"
              shouldReduceMotion={shouldReduceMotion}
            />
            <StatCard
              icon={<Scale className="w-5 h-5 text-[#2563EB]" />}
              label="Contingency Bias"
              value="0%"
              shouldReduceMotion={shouldReduceMotion}
            />
            <StatCard
              icon={<ShieldCheck className="w-5 h-5 text-[#0B1D3A]" />}
              label="Standards"
              value="STD 01–04"
              shouldReduceMotion={shouldReduceMotion}
            />
            <StatCard
              icon={<Lock className="w-5 h-5 text-[#2563EB]" />}
              label="Confidentiality"
              value="100%"
              shouldReduceMotion={shouldReduceMotion}
            />
          </motion.div>
        </div>
      </section>

      {/* 2. Agency Leadership (CEO & MD Arched Showcase) */}
      <DnaLeadershipSection />

      {/* 3. Arched Editorial Showcase (Matching OurJourneyExpansion Aesthetic) */}
      <section
        id="agency-mandate"
        className="relative w-full py-20 sm:py-24 lg:py-28 overflow-hidden bg-[#F8FAFC] border-t border-b border-slate-100"
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute top-1/4 -left-24 w-[500px] h-[500px] bg-[#5B7CF0]/5 rounded-full blur-[140px]" />
          <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-[#2FE0D0]/6 rounded-full blur-[140px]" />
        </div>

        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* LEFT: ARCHED PHOTO FRAME WITH OVERLAPPING SECONDARY PHOTO */}
            <motion.div
              className="md:col-span-5 lg:col-span-6 flex flex-col items-center md:items-start"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, ease: DIGI_EASE }}
            >
              <div className="relative w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[540px] mx-auto md:mx-0">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[220px] sm:rounded-t-[260px] lg:rounded-t-[290px] rounded-b-2xl sm:rounded-b-3xl border-[6px] sm:border-8 border-white bg-slate-100 shadow-[0_25px_60px_rgba(11,29,58,0.12),0_8px_24px_rgba(11,29,58,0.06)] group transition-shadow duration-500 hover:shadow-[0_30px_70px_rgba(37,99,235,0.16)]">
                  <Image
                    src="/images/about-agency.jpg"
                    alt="Independent investigative dossier review and verification desk"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="hidden sm:block absolute -bottom-8 -right-4 lg:-bottom-10 lg:-right-6 w-48 sm:w-56 lg:w-[260px] aspect-[4/3] rounded-2xl overflow-hidden border-4 border-white shadow-[0_16px_36px_rgba(11,29,58,0.16)] bg-white z-10 transition-transform duration-500 hover:scale-105">
                  <Image
                    src="/images/about-approach.jpg"
                    alt="Structured evidentiary timeline review table"
                    fill
                    sizes="(max-width: 1024px) 220px, 260px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/45 to-transparent pointer-events-none" />
                </div>

                <div className="mt-8 sm:mt-12 flex items-center justify-center md:justify-start">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(11,29,58,0.06)] text-xs font-semibold text-[#0B1D3A]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0]" />
                    <span>DNA Professional Investigation Agency</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: EDITORIAL NARRATIVE */}
            <motion.div
              className="md:col-span-7 lg:col-span-6 flex flex-col justify-center text-left"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, delay: 0.1, ease: DIGI_EASE }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-2">
                {aboutProfileContent.introduction.eyebrow}
              </p>
              <h2 className="font-editorial-serif font-serif font-bold text-3xl sm:text-4xl lg:text-[3.25rem] xl:text-[3.75rem] text-[#0B1D3A] tracking-[-0.025em] leading-[1.08] mb-3.5">
                {aboutProfileContent.introduction.title}
              </h2>

              <p className="font-editorial-serif font-serif italic text-lg sm:text-xl text-[#2563EB] font-medium leading-snug mb-5">
                {aboutProfileContent.introduction.lead}
              </p>

              <div className="w-16 h-[2.5px] bg-[#2563EB] mb-6 rounded-full" />

              <div className="space-y-5 text-base sm:text-[17px] text-[#0F1E36] font-sans font-medium leading-[1.85] max-w-2xl">
                {aboutProfileContent.introduction.paragraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200/90 grid gap-3 sm:grid-cols-3">
                {aboutProfileContent.introduction.highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-start gap-2 shadow-2xs"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#0B1D3A] leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Mission • Vision • Values (Exact Pastel-Blue InfoCard Triad) */}
      <section className="py-20 md:py-24 lg:py-28 relative z-10 border-t border-slate-100 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-16 lg:mb-20">
            <RevealHeading
              as="h2"
              duration={0.7}
              className="font-editorial-serif font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.08] text-center mb-4 sm:mb-5"
            >
              <span className="block whitespace-normal sm:whitespace-nowrap">
                Mission &bull; Vision &bull; Values
              </span>
            </RevealHeading>
            <RevealDescription
              duration={0.6}
              delay={0.12}
              className="text-base sm:text-lg text-[#1D2F4F]/75 max-w-2xl mx-auto leading-relaxed"
            >
              The foundational pillars steering our evidentiary field work and client confidentiality.
            </RevealDescription>
          </div>

          <div className="grid gap-8 md:grid-cols-3 items-stretch">
            <InfoCard
              icon={<Rocket className="w-8 h-8 transition-colors duration-300" />}
              title="Mission"
              description={aboutProfileContent.mission.statement}
            />
            <InfoCard
              icon={<Eye className="w-8 h-8 transition-colors duration-300" />}
              title="Vision"
              description={aboutProfileContent.vision.statement}
            />
            <InfoCard
              icon={<Gem className="w-8 h-8 transition-colors duration-300" />}
              title="Confidentiality"
              description={aboutProfileContent.confidentiality.summary}
            />
          </div>
        </div>
      </section>

      {/* 4. Dark Navy Practice Approach, Core Values & Standards */}
      <section className="py-20 md:py-24 px-5 sm:px-8 lg:px-12 bg-[#0B1D3A] text-white relative overflow-hidden">
        <div className="absolute -top-24 left-1/3 w-[500px] h-[250px] bg-[#2FE0D0]/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-[1280px] mx-auto space-y-16 relative z-10">
          {/* Approach & Objective Reporting */}
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
                  {aboutProfileContent.approach.eyebrow}
                </p>
                <h2 className="font-editorial-serif font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {aboutProfileContent.approach.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {aboutProfileContent.approach.lead}
                </p>
              </div>

              <div className="space-y-4">
                {aboutProfileContent.approach.steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-white/10 bg-[#122646] p-5 flex items-start gap-4"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2FE0D0]/15 border border-[#2FE0D0]/30 text-xs font-bold text-[#2FE0D0]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">{step.title}</h3>
                      <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl border border-white/12 bg-white/[0.04] p-7 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2FE0D0]">
                <FileCheck2 className="h-4 w-4" />
                <span>{aboutProfileContent.objectiveReporting.eyebrow}</span>
              </div>
              <h3 className="font-editorial-serif font-serif text-2xl sm:text-3xl font-bold text-white">
                {aboutProfileContent.objectiveReporting.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {aboutProfileContent.objectiveReporting.lead}
              </p>
              <ul className="space-y-3 pt-2 border-t border-white/10">
                {aboutProfileContent.objectiveReporting.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 text-[#2FE0D0] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6 Core Values */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
                  Core Values
                </p>
                <h2 className="font-editorial-serif font-serif text-3xl sm:text-4xl font-bold text-white">
                  Six Guiding Principles
                </h2>
              </div>
              <Link
                href="/why-choose-us"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-medium text-white hover:bg-white/20 transition-colors self-start"
              >
                <span>See Why Clients Partner With Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {aboutProfileContent.coreValues.map((value) => (
                <div
                  key={value.title}
                  className="rounded-2xl border border-white/10 bg-[#122646] p-6"
                >
                  <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mandatory Standards STD-01 to STD-04 */}
          <div className="pt-8 border-t border-white/10">
            <h3 className="text-xl font-bold text-white mb-6">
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
                  <h4 className="text-base font-semibold text-white mb-1.5">{std.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{std.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Active Empanelments Showcase */}
      <InsurerPortfolioSection variant="light" />

      {/* 6. Halden Navy CTA Box */}
      <CityLandscapeSection
        title={aboutProfileContent.cta.title}
        description={aboutProfileContent.cta.description}
      />

      {/* Global Subtle Halden Cyan Bowl Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[340px] bg-[#2FE0D0]/10 rounded-[100%] blur-[90px]" />
      </div>
    </main>
  );
}
