"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  RevealHeading,
  RevealDescription,
  DIGI_EASE,
} from "@/components/common/RevealAnimation";

export default function CityLandscapeSection({
  title = "Ready to Verify a Claim With Objective Precision?",
  description = "Share your verification scope, service line, and jurisdiction with DNA Professional Investigation Agency through our confidential intake desk.",
  primaryHref = "/contact",
  primaryLabel = "Request an Enquiry",
}: {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 bg-white transition-colors duration-300">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: DIGI_EASE }}
          className="relative w-full rounded-3xl sm:rounded-[32px] bg-[#0B1D3A] bg-gradient-to-br from-[#0B1D3A] via-[#0E2448] to-[#071326] border border-white/12 shadow-[0_20px_60px_rgba(11,29,58,0.25)] hover:shadow-[0_25px_70px_rgba(11,29,58,0.35)] hover:border-white/20 transition-all duration-500 p-8 sm:p-12 lg:p-14 text-center flex flex-col items-center justify-center overflow-hidden text-white"
        >
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[550px] h-[220px] bg-[#2FE0D0]/15 blur-[90px] pointer-events-none rounded-full anim-ambient-pulse" />
          <div className="absolute -bottom-20 -right-10 w-72 h-72 bg-[#5B7CF0]/15 blur-[90px] pointer-events-none rounded-full" />
          <div className="absolute -bottom-20 -left-10 w-72 h-72 bg-[#2563EB]/10 blur-[90px] pointer-events-none rounded-full" />

          <RevealHeading
            as="h2"
            duration={0.8}
            className="relative text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 sm:mb-5 max-w-2xl"
          >
            {title}
          </RevealHeading>

          <RevealDescription
            duration={0.7}
            delay={0.18}
            className="relative text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-xl mb-6 sm:mb-8 font-normal"
          >
            {description}
          </RevealDescription>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.32, ease: DIGI_EASE }}
          >
            <Link
              href={primaryHref}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white hover:bg-slate-50 text-[#0B1D3A] text-sm sm:text-base font-bold rounded-full shadow-[0_8px_25px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_35px_rgba(47,224,208,0.35)] border border-transparent hover:border-[#2FE0D0]/40 anim-button-glow transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#2FE0D0] anim-radar-ping transition-all duration-200 group-hover:scale-0 group-hover:opacity-0" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2FE0D0] transition-all duration-200 group-hover:scale-0 group-hover:opacity-0" />
              </span>
              <span>{primaryLabel}</span>
              <ArrowRight
                size={16}
                className="w-0 scale-0 opacity-0 -ml-1 transition-all duration-200 text-[#0B1D3A] group-hover:w-4 group-hover:scale-100 group-hover:opacity-100 group-hover:ml-0"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
