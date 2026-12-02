"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionValue,
} from "framer-motion";
import { DIGI_EASE } from "@/components/common/RevealAnimation";

const PROCESS_STACK_POINTS = [
  {
    number: "01",
    title: "Enquiry & Conflict Screening",
    description:
      "Receive the confidential client referral, confirm claim category and jurisdiction scope, and verify independence via conflict screening.",
    image: "/images/service-medical.jpg",
    imageAlt: "Medical records review intake and conflict screening desk",
  },
  {
    number: "02",
    title: "Mandate & Statutory Authorisation",
    description:
      "Confirm written client referral instructions, applicable policyholder consents, and statutory boundaries prior to any field action.",
    image: "/images/service-hospital.jpg",
    imageAlt: "Hospital facility verification under written client authorisation",
  },
  {
    number: "03",
    title: "On-Ground & Institutional Verification",
    description:
      "Inspect treating hospitals, accident corridors, workshops, residential addresses, employers, and official registries firsthand.",
    image: "/images/service-motor.jpg",
    imageAlt: "Motor claim inspection bay and on-site verification check",
  },
  {
    number: "04",
    title: "Witness & Third-Party Enquiries",
    description:
      "Conduct discreet, respectful vicinity enquiries and voluntary interviews with relevant contacts, separating statements from verified records.",
    image: "/images/service-field.jpg",
    imageAlt: "Field streetscape representing discreet local enquiries",
  },
  {
    number: "05",
    title: "Cross-Source Corroboration & QC",
    description:
      "Cross-check dates, treatment timelines, billing items, and timestamped exhibits internally against referral questions before release.",
    image: "/images/about-approach.jpg",
    imageAlt: "Analytical table for evidentiary corroboration and review",
  },
  {
    number: "06",
    title: "Objective Evidentiary Delivery",
    description:
      "Deliver a neutral, chronological, source-attributed investigation dossier exclusively to the designated authorised client recipient.",
    image: "/images/service-document.jpg",
    imageAlt: "Archival verification folders representing controlled report handover",
  },
];

interface StackingCardProps {
  point: (typeof PROCESS_STACK_POINTS)[0];
  index: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  baseTop: number;
  stackStep: number;
  shouldReduceMotion: boolean | null;
}

function StackingCard({
  point,
  index,
  total,
  progress,
  range,
  targetScale,
  baseTop,
  stackStep,
  shouldReduceMotion,
}: StackingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: cardProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(cardProgress, [0, 1], [1.12, 1]);

  const isLast = index === total - 1;
  const scale = useTransform(
    progress,
    isLast ? [0.99, 1] : range,
    isLast ? [1, 1] : [1, targetScale]
  );

  const maxOverlay = (total - 1 - index) * 0.05;
  const overlayOpacity = useTransform(
    progress,
    isLast ? [0.99, 1] : range,
    isLast ? [0, 0] : [0, maxOverlay]
  );

  const topPosition = baseTop + index * stackStep;

  return (
    <div
      ref={cardRef}
      className={`${
        isLast ? "h-auto pb-0" : "h-[52vh] sm:h-[58vh] lg:h-[62vh]"
      } flex items-start justify-center sticky transition-all`}
      style={{
        top: `${topPosition}px`,
        zIndex: 10 + index,
      }}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { scale }}
        className="w-full max-w-[920px] mx-auto px-4 sm:px-6"
      >
        <div className="group relative bg-white/95 backdrop-blur-xl rounded-[28px] p-5 sm:p-6 lg:p-7 border border-[#8B5CF6]/20 hover:border-[#8B5CF6]/45 shadow-[0_16px_40px_rgba(11,29,58,0.08)] hover:shadow-[0_24px_55px_rgba(11,29,58,0.13)] transition-all duration-300 flex flex-col md:flex-row items-center gap-5 sm:gap-7 overflow-hidden">
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: overlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#0B1D3A] rounded-[28px] z-30 transition-opacity"
          />

          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#8B5CF6]/10 to-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none" />

          {/* Verified Agency Photo Container */}
          <div className="w-full md:w-[260px] lg:w-[310px] aspect-[16/10] md:aspect-[4/3] shrink-0 rounded-2xl overflow-hidden shadow-xs relative bg-slate-100">
            <motion.img
              style={shouldReduceMotion ? undefined : { scale: imageScale }}
              src={point.image}
              alt={point.imageAlt}
              className="w-full h-full object-cover object-center filter contrast-[1.04] brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-[10px] font-bold tracking-wider uppercase border border-white/20 shadow-xs">
              Stage {point.number} / 06
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 text-left flex flex-col justify-center w-full">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="font-editorial-serif font-serif font-bold text-2xl sm:text-3xl text-[#8B5CF6] tracking-tight">
                {point.number}
              </span>
              <span className="w-7 h-[1.5px] bg-gradient-to-r from-[#8B5CF6] to-[#2563EB]/40 rounded-full" />
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200/60">
                DNA Verification Protocol
              </span>
            </div>

            <h3 className="font-editorial-serif font-serif font-bold text-xl sm:text-2xl lg:text-[1.65rem] text-[#0B1D3A] tracking-tight leading-snug mb-2.5 group-hover:text-[#2563EB] transition-colors duration-300">
              {point.title}
            </h3>

            <p className="font-sans text-xs sm:text-[13.5px] lg:text-[14.5px] text-[#0B1D3A]/75 font-normal leading-relaxed">
              {point.description}
            </p>

            <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Authorised Evidentiary Standard</span>
              </span>
              <span className="text-[#8B5CF6] font-semibold">
                Step {point.number} of 06
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function TheOpportunitySection() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const [screenConfig, setScreenConfig] = useState({
    baseTop: 120,
    stackStep: 20,
  });

  useEffect(() => {
    const updateConfig = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setScreenConfig({ baseTop: 85, stackStep: 12 });
      } else if (w < 1024) {
        setScreenConfig({ baseTop: 105, stackStep: 16 });
      } else {
        setScreenConfig({ baseTop: 120, stackStep: 20 });
      }
    };

    updateConfig();
    window.addEventListener("resize", updateConfig);
    return () => window.removeEventListener("resize", updateConfig);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="investigation-process-overview"
      className="pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-12 sm:pb-14 md:pb-16 lg:pb-20 bg-gradient-to-b from-white via-[#FAF9FF] to-white relative overflow-visible border-t border-b border-[#0B1D3A]/10 transition-colors duration-300"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 -left-40 w-[550px] h-[550px] bg-gradient-to-br from-[#8B5CF6]/8 via-[#6366F1]/5 to-transparent rounded-full blur-[110px]" />
        <div className="absolute bottom-20 -right-40 w-[550px] h-[550px] bg-gradient-to-tl from-[#2563EB]/8 via-[#8B5CF6]/5 to-transparent rounded-full blur-[110px]" />
      </div>

      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* 1. SECTION HEADER */}
        <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-18 lg:mb-20">
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: DIGI_EASE }}
            className="font-editorial-serif font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.08] text-center mb-4 sm:mb-5"
          >
            How Our Investigation{" "}
            <span className="text-[#2563EB]">Process Works</span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.18, ease: DIGI_EASE }}
            className="font-sans text-base sm:text-lg md:text-[1.125rem] text-[#0B1D3A]/80 font-normal leading-relaxed max-w-2xl mx-auto text-center"
          >
            Every assignment moves through structured authorisation checks, discreet primary-source
            verification, and neutral report delivery.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: 0.25, ease: DIGI_EASE }}
            className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#8B5CF6]/30 to-transparent mx-auto mt-6"
          />
        </div>

        {/* 2. SCROLL-DRIVEN STACKING CARDS CONTAINER */}
        <div ref={containerRef} className="relative w-full max-w-[1040px] mx-auto">
          {PROCESS_STACK_POINTS.map((point, index) => {
            const total = PROCESS_STACK_POINTS.length;
            const targetScale = 1 - (total - 1 - index) * 0.035;
            const startRange = index / (total - 1);
            const range: [number, number] = [startRange, 1];

            return (
              <StackingCard
                key={point.number}
                point={point}
                index={index}
                total={total}
                progress={scrollYProgress}
                range={range}
                targetScale={targetScale}
                baseTop={screenConfig.baseTop}
                stackStep={screenConfig.stackStep}
                shouldReduceMotion={shouldReduceMotion}
              />
            );
          })}
        </div>

        {/* 3. CENTERED TIMELINE CTA BUTTON */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, delay: 0.2, ease: DIGI_EASE }}
          className="text-center mt-8 sm:mt-10 lg:mt-12 relative z-20"
        >
          <Link
            href="/investigation-process"
            className="group inline-flex items-center gap-3 px-8 sm:px-9 py-4 rounded-full bg-[#0B1D3A] hover:bg-[#2563EB] text-white text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 border border-[#0B1D3A] hover:border-[#2563EB]"
          >
            <span>Explore Full 9-Stage Investigation Process</span>
            <span className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center text-xs transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
