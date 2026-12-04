"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[90vh] pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden flex flex-col justify-center selection:bg-[#2FE0D0]/30 selection:text-[#0B1D3A]">
      <HeroVideoBackground
        overlayClassName="absolute inset-0 bg-white/10 sm:bg-white/5 pointer-events-none"
        bottomFadeClassName="absolute inset-x-0 bottom-0 h-32 sm:h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none"
      />

      <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
          {/* LEFT SIDE: MAIN HEADLINE */}
          <motion.div
            className="lg:col-span-6 xl:col-span-6 flex flex-col justify-start text-left"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-editorial-serif font-serif text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[3.85rem] xl:text-[4.35rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.12] sm:leading-[1.08] text-left">
              <span className="font-normal block">Objective Claim</span>
              <span className="font-normal block">Investigations</span>
              <span className="font-bold block sm:whitespace-nowrap">
                Anchored in Evidence
              </span>
            </h1>
          </motion.div>

          {/* RIGHT SIDE: DESCRIPTION & CALL TO ACTION */}
          <motion.div
            className="lg:col-span-6 xl:col-span-6 flex flex-col justify-start text-left pt-4 sm:pt-6 lg:pt-[165px] xl:pt-[185px]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-sans text-[15.5px] sm:text-[16px] lg:text-[16.5px] text-[#0B1D3A] font-semibold leading-[1.75] sm:leading-[1.8] tracking-[0.005em] w-full max-w-full lg:max-w-[620px] mb-8 text-left">
              DNA Professional Investigation Agency conducts independent, primary-source claim
              investigations across medical, hospital, motor, accident, life, field, address,
              employment, and document verification—delivering objective evidentiary dossiers for
              insurance companies, TPAs, intermediaries, and corporate organisations.
            </p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full"
            >
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#0B1D3A] text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm font-semibold shadow-[0_8px_24px_rgba(11,29,58,0.18)] hover:bg-[#1D2F4F] hover:shadow-xl transition-all duration-200"
              >
                <span className="w-2 h-2 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-125" />
                <span>Explore 9 Investigation Services</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 text-[#2FE0D0] group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full border border-[#0B1D3A]/25 text-sm font-semibold text-[#0B1D3A] hover:bg-white/80 transition-colors backdrop-blur-xs cursor-pointer"
              >
                <span>Request an Enquiry</span>
                <ChevronRight size={15} className="text-[#0B1D3A]/60" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
