"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck,
  SearchCheck,
  FileCheck2,
  ClipboardCheck,
  ArrowRight,
  Lock,
} from "lucide-react";
import {
  RevealEyebrow,
  RevealHeading,
  RevealDescription,
  DIGI_EASE,
} from "@/components/common/RevealAnimation";

const INVESTIGATION_PILLARS = [
  {
    step: "01",
    title: "Authorise",
    subtitle: "Scope & Mandate",
    desc: "Confirm referral scope, conflict clearance, and lawful written authorisation before field work.",
    icon: ShieldCheck,
  },
  {
    step: "02",
    title: "Verify",
    subtitle: "Primary Sources",
    desc: "Inspect hospitals, accident sites, municipal registries, employers, and residential addresses firsthand.",
    icon: SearchCheck,
  },
  {
    step: "03",
    title: "Corroborate",
    subtitle: "Cross-Source Checks",
    desc: "Reconcile documentary timelines, invoices, witness accounts, and physical observations for consistency.",
    icon: ClipboardCheck,
  },
  {
    step: "04",
    title: "Report",
    subtitle: "Objective Dossier",
    desc: "Deliver neutral, chronological evidentiary dossiers exclusively to the designated authorised client.",
    icon: FileCheck2,
  },
];

export default function DarkSplitSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-10 sm:py-14 lg:py-16 bg-white overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative w-full rounded-3xl sm:rounded-[36px] lg:rounded-[40px] bg-[#0B1D3A] border border-white/12 p-6 sm:p-8 md:p-10 lg:p-12 shadow-[0_25px_80px_rgba(11,29,58,0.35)] overflow-hidden text-white">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#2FE0D0]/10 blur-[130px] pointer-events-none anim-float-slow" />
          <div className="absolute bottom-0 left-10 w-[450px] h-[450px] rounded-full bg-[#5B7CF0]/10 blur-[130px] pointer-events-none anim-float-reverse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-[#38BDF8]/5 blur-[140px] pointer-events-none anim-ambient-pulse" />

          <div className="flex flex-col items-center text-center relative z-20 mb-4 sm:mb-6">
            <RevealEyebrow>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-[0.2em] text-[#8FD5F1] uppercase backdrop-blur-md shadow-xs anim-float-subtle transition-transform duration-300 hover:scale-105">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#2FE0D0] anim-radar-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2FE0D0]" />
                </span>
                <span>DNA PROFESSIONAL INVESTIGATION AGENCY</span>
              </div>
            </RevealEyebrow>
          </div>

          <div className="text-center max-w-4xl mx-auto relative z-20 mb-8 sm:mb-10 lg:mb-12">
            <RevealHeading
              as="h2"
              className="font-editorial-serif font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] font-bold text-white tracking-[-0.015em] leading-[1.14] sm:leading-[1.1] mb-5 text-balance"
            >
              Independent Fact-Finding Built for Claims Integrity
            </RevealHeading>

            <RevealDescription delay={0.16} as="div">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-base sm:text-lg md:text-xl lg:text-[20px] leading-relaxed text-slate-200">
                <span className="font-bold text-[#93C5FD] tracking-tight whitespace-nowrap">
                  Zero Contingency Bias.
                </span>
                <span className="text-slate-300 font-normal">
                  Objective field verification confirming genuine claims and uncovering material discrepancies.
                </span>
              </div>
            </RevealDescription>
          </div>

          <div className="relative z-20 max-w-5xl mx-auto mb-8 sm:mb-10 lg:mb-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
              {INVESTIGATION_PILLARS.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <motion.div
                    key={stage.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.7,
                      delay: 0.2 + idx * 0.1,
                      ease: DIGI_EASE,
                    }}
                    className="group relative rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 hover:border-[#93C5FD]/50 p-5 sm:p-6 transition-all duration-300 flex flex-col items-center text-center backdrop-blur-xs hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(47,224,208,0.12)] cursor-default"
                  >
                    <div className="relative mb-3.5 flex items-center justify-center">
                      <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#2FE0D0] group-hover:text-[#0B1D3A] transition-all duration-300 shadow-md anim-float-subtle group-hover:anim-none">
                        <Icon size={24} className="transition-colors duration-300" />
                      </div>
                      <span className="absolute -top-1.5 -right-2 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-[#0B1D3A] border border-white/20 text-[#8FD5F1]">
                        {stage.step}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#8FD5F1] transition-colors mb-1">
                      {stage.title}
                    </h3>
                    <span className="text-[11px] sm:text-xs font-semibold text-[#2FE0D0] uppercase tracking-wider mb-2">
                      {stage.subtitle}
                    </span>
                    <p className="text-xs sm:text-[13px] text-slate-300/80 leading-relaxed font-normal">
                      {stage.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative z-20 pt-6 sm:pt-8 border-t border-white/12 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-sm sm:text-base font-bold text-white tracking-wide">
                <span>DNA Professional Investigation Agency</span>
                <Lock size={14} className="text-[#2FE0D0] anim-float-subtle" />
              </div>
              <div className="text-xs sm:text-sm text-[#8FD5F1] font-semibold mt-0.5">
                Confidential Intake · Lawful Field Conduct · Objective Reporting
              </div>
            </div>

            <div className="flex items-center shrink-0 w-full sm:w-auto">
              <Link
                href="/about"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#2FE0D0] via-[#5B7CF0] to-[#2FE0D0] bg-[length:200%_auto] hover:bg-right text-[#0B1D3A] font-bold text-sm sm:text-[15px] shadow-[0_8px_25px_rgba(47,224,208,0.25)] hover:shadow-[0_12px_35px_rgba(47,224,208,0.45)] hover:scale-[1.02] anim-button-glow transition-all duration-300 cursor-pointer"
              >
                <span>About Our Governance &amp; Standards</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
