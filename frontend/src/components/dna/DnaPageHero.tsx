"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";
import { DnaBreadcrumb, type BreadcrumbItem } from "@/components/dna/DnaBreadcrumb";
import { DIGI_EASE } from "@/components/common/RevealAnimation";

interface HeroAction {
  label: string;
  href: string;
}

export function DnaPageHero({
  breadcrumbs,
  eyebrow,
  eyebrowIcon,
  title,
  description,
  primaryAction,
  secondaryAction,
  badgeExtra,
}: {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  title: string;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  aside?: ReactNode;
  badgeExtra?: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[90vh] pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden flex flex-col justify-center selection:bg-[#2FE0D0]/30 selection:text-[#0B1D3A]">
      <HeroVideoBackground
        overlayClassName="absolute inset-0 bg-white/10 sm:bg-white/5 pointer-events-none"
        bottomFadeClassName="absolute inset-x-0 bottom-0 h-32 sm:h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none"
      />

      <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10 my-auto">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <DnaBreadcrumb items={breadcrumbs} />
        </div>

        {/* Two-Column Diagonal Editorial Hero Matching Home Page */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
          {/* LEFT: EYEBROW + MAIN SERIF HEADLINE */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.85, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: DIGI_EASE }}
            className="lg:col-span-6 flex flex-col justify-start text-left"
          >
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#CBDDF5] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] shadow-2xs backdrop-blur-sm">
                {eyebrowIcon}
                <span>{eyebrow}</span>
              </span>
              {badgeExtra}
            </div>

            <h1 className="font-editorial-serif font-serif text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[3.85rem] xl:text-[4.35rem] font-bold text-[#0B1D3A] tracking-[-0.02em] leading-[1.1] text-left">
              {title}
            </h1>
          </motion.div>

          {/* RIGHT: STAGGERED DESCRIPTION & CTAS */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.85, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.05, ease: DIGI_EASE }}
            className="lg:col-span-6 flex flex-col justify-start text-left pt-2 sm:pt-4 lg:pt-[165px] xl:pt-[185px]"
          >
            <p className="font-sans text-[15.5px] sm:text-[16px] lg:text-[16.5px] text-[#0B1D3A] font-semibold leading-[1.75] sm:leading-[1.8] tracking-[0.005em] w-full max-w-[620px] mb-8 text-left">
              {description}
            </p>

            {(primaryAction || secondaryAction) && (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full">
                {primaryAction && (
                  <Link
                    href={primaryAction.href}
                    className="group inline-flex items-center justify-center gap-2.5 bg-[#0B1D3A] text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm font-semibold shadow-[0_8px_24px_rgba(11,29,58,0.18)] hover:bg-[#1D2F4F] hover:shadow-xl transition-all duration-200"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-125" />
                    <span>{primaryAction.label}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 text-[#2FE0D0] group-hover:translate-x-1"
                    />
                  </Link>
                )}

                {secondaryAction && (
                  <Link
                    href={secondaryAction.href}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full border border-[#0B1D3A]/25 text-sm font-semibold text-[#0B1D3A] hover:bg-white/80 transition-colors backdrop-blur-xs cursor-pointer"
                  >
                    <span>{secondaryAction.label}</span>
                    <ChevronRight size={15} className="text-[#0B1D3A]/60" />
                  </Link>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
