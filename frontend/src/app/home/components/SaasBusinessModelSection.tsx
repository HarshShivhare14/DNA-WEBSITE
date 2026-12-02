"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import {
  RevealHeading,
  RevealDescription,
  RevealEyebrow,
  DIGI_EASE,
} from "@/components/common/RevealAnimation";

export default function SaasBusinessModelSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="verification-architecture"
      className="relative z-10 w-full bg-gradient-to-b from-white via-[#F8FAFD] to-white border-t border-slate-200/70 py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[340px] bg-[#2FE0D0]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-10 w-[420px] h-[280px] bg-[#2563EB]/06 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <RevealEyebrow className="justify-center mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF3FD] border border-[#CBDDF5] text-xs font-bold tracking-wider text-[#2563EB] uppercase shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0] animate-pulse" />
              <span>Why Primary-Source Verification</span>
            </span>
          </RevealEyebrow>

          <RevealHeading
            as="h2"
            duration={0.8}
            className="font-editorial-serif font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.12] sm:leading-[1.1] text-center text-balance max-w-4xl mx-auto"
          >
            Clarity Anchored in Field Facts, Documentation &amp; Lawful Conduct.
          </RevealHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-center">
          <motion.div
            className="md:col-span-6 lg:col-span-6 w-full flex justify-center pb-6 md:pb-0"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: DIGI_EASE }}
          >
            <div className="relative w-full max-w-[480px] sm:max-w-[520px] lg:max-w-[540px]">
              <div className="absolute -top-3.5 -left-2 sm:-top-4 sm:-left-4 z-20 px-3.5 py-2 rounded-xl bg-white border border-[#CBDDF5] shadow-[0_8px_24px_rgba(11,29,58,0.08)] flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#EAF3FD] text-[#2563EB] flex items-center justify-center shrink-0 border border-[#3B82F6]/20">
                  <ShieldCheck size={15} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#2563EB] uppercase tracking-wider leading-none">
                    Verification Mandate
                  </p>
                  <p className="text-xs font-bold text-[#0B1D3A] leading-tight mt-0.5">
                    Authorised &amp; Confidential
                  </p>
                </div>
              </div>

              <div className="relative aspect-[16/11] w-full rounded-2xl sm:rounded-3xl overflow-hidden border-4 sm:border-[6px] border-white shadow-[0_25px_60px_rgba(11,29,58,0.12),0_8px_24px_rgba(11,29,58,0.06)] bg-slate-100 group transition-shadow duration-500 hover:shadow-[0_30px_70px_rgba(37,99,235,0.18)]">
                <Image
                  src="/images/about-agency.jpg"
                  alt="Claim investigation dossier review and evidentiary documentation desk"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 540px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1D3A]/25 via-transparent to-white/10 pointer-events-none" />
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-[#CBDDF5] shadow-md text-xs font-bold text-[#0B1D3A]">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span>Chain of Custody Protocol</span>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 lg:-bottom-8 lg:-right-6 w-44 sm:w-56 aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border-4 border-white shadow-[0_16px_36px_rgba(11,29,58,0.18)] bg-white z-10 transition-transform duration-500 hover:scale-105">
                <Image
                  src="/images/about-approach.jpg"
                  alt="Structured analytical investigation review briefing"
                  fill
                  sizes="(max-width: 640px) 180px, 240px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-2.5 left-3 text-white text-[11px] font-semibold flex items-center gap-1.5 drop-shadow-sm">
                  <FileCheck2 size={12} className="text-[#2FE0D0]" />
                  <span>Objective Dossiers</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="md:col-span-6 lg:col-span-6 flex flex-col justify-center text-left pt-4 md:pt-0">
            <div className="space-y-5 sm:space-y-6 text-[#0F1E36] font-sans text-base sm:text-[17px] lg:text-[18px] leading-[1.85] font-normal">
              <RevealDescription duration={0.7} delay={0.15} as="p">
                At DNA Professional Investigation Agency, every assignment operates under clear client
                authorisation, statutory discipline, and primary-source verification. Rather than relying
                solely on scanned attachments, our field investigators corroborate medical records,
                hospital setups, accident corridors, and official registries firsthand.
              </RevealDescription>

              <RevealDescription duration={0.7} delay={0.25} as="p">
                Our findings remain strictly neutral—substantiating genuine claims for timely settlement
                as readily as documenting material variances or non-disclosure for formal review.
              </RevealDescription>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.35, ease: DIGI_EASE }}
              className="pt-6 sm:pt-7 mt-6 sm:mt-7 border-t border-slate-200/90 flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm font-sans"
            >
              <div className="flex items-center gap-2 text-[#0B1D3A] font-semibold">
                <CheckCircle2 size={16} className="text-[#2563EB] shrink-0" />
                <span>Lawful Field Conduct</span>
              </div>
              <div className="flex items-center gap-2 text-[#0B1D3A] font-semibold">
                <CheckCircle2 size={16} className="text-[#2563EB] shrink-0" />
                <span>Need-to-Know Confidentiality</span>
              </div>
              <div className="flex items-center gap-2 text-[#0B1D3A] font-semibold">
                <CheckCircle2 size={16} className="text-[#2563EB] shrink-0" />
                <span>Source-Attributed Exhibits</span>
              </div>
            </motion.div>

            <div className="mt-7">
              <Link
                href="/why-choose-us"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] hover:text-[#0B1D3A] transition-colors group"
              >
                <span>Read Our Investigation Commitments</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
