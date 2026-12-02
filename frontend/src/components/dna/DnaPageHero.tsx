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
  aside,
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
    <section className="relative w-full pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden flex flex-col justify-center">
      <HeroVideoBackground
        overlayClassName="absolute inset-0 bg-white/15 sm:bg-white/10 pointer-events-none"
        bottomFadeClassName="absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none"
      />

      <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className={aside ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center" : "max-w-3xl"}>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.85, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: DIGI_EASE }}
            className={aside ? "lg:col-span-7 space-y-5" : "space-y-5"}
          >
            <DnaBreadcrumb items={breadcrumbs} />

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#CBDDF5] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] shadow-2xs backdrop-blur-sm">
                {eyebrowIcon}
                <span>{eyebrow}</span>
              </span>
              {badgeExtra}
            </div>

            <h1 className="font-editorial-serif font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-[#0B1D3A] tracking-[-0.02em] leading-[1.1]">
              {title}
            </h1>

            <p className="text-base sm:text-lg text-[#0B1D3A]/85 font-medium leading-[1.75] max-w-2xl">
              {description}
            </p>

            {(primaryAction || secondaryAction) && (
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                {primaryAction && (
                  <Link
                    href={primaryAction.href}
                    className="group inline-flex items-center justify-center gap-2.5 bg-[#0B1D3A] text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-[0_8px_24px_rgba(11,29,58,0.18)] hover:bg-[#1D2F4F] transition-all duration-200"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#2FE0D0] transition-transform group-hover:scale-125" />
                    <span>{primaryAction.label}</span>
                    <ArrowRight
                      size={15}
                      className="text-[#2FE0D0] transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                )}
                {secondaryAction && (
                  <Link
                    href={secondaryAction.href}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#0B1D3A]/25 text-sm font-semibold text-[#0B1D3A] hover:bg-white/85 transition-colors backdrop-blur-xs"
                  >
                    <span>{secondaryAction.label}</span>
                    <ChevronRight size={15} className="text-[#0B1D3A]/60" />
                  </Link>
                )}
              </div>
            )}
          </motion.div>

          {aside && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.85, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.04, ease: DIGI_EASE }}
              className="lg:col-span-5"
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
