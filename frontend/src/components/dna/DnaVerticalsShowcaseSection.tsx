"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Building2,
  CarFront,
  TriangleAlert,
  FileHeart,
  Compass,
  MapPin,
  BriefcaseBusiness,
  FileCheck2,
  ShieldCheck,
  Landmark,
  Scale,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { DIGI_EASE } from "@/components/common/RevealAnimation";

export interface VerificationVerticalItem {
  id: string;
  number: string;
  name: string;
  eyebrow: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  image: string;
  imageAlt: string;
}

const VERIFICATION_VERTICALS: VerificationVerticalItem[] = [
  {
    id: "health-medical",
    number: "01",
    name: "Health & Medical Claims",
    eyebrow: "Health Insurance Vertical",
    description:
      "Primary-source verification of treatment timelines, clinical notes, pharmacy consumption, and diagnostic records for retail and group health insurers.",
    href: "/services/medical-claim-investigation",
    ctaLabel: "Explore Medical Verification",
    icon: Activity,
    image: "/images/service-medical.jpg",
    imageAlt: "Clinical and medical documentation verification desk",
  },
  {
    id: "tpa-hospital",
    number: "02",
    name: "Third Party Administrators",
    eyebrow: "Hospital Network Audits",
    description:
      "On-site hospital infrastructure inspections, OT and ICU capability checks, authorised inpatient register reviews, and tariff corroboration.",
    href: "/services/hospital-verification",
    ctaLabel: "Explore Hospital Verification",
    icon: Building2,
    image: "/images/service-hospital.jpg",
    imageAlt: "Hospital exterior representing facility verification",
  },
  {
    id: "motor-carriers",
    number: "03",
    name: "Motor OD & TP Carriers",
    eyebrow: "Motor Claim Vertical",
    description:
      "Workshop physical inspections, driver identity and licensing checks, route-timing correlation, and pre-existing damage scrutiny.",
    href: "/services/motor-claim-investigation",
    ctaLabel: "Explore Motor Verification",
    icon: CarFront,
    image: "/images/service-motor.jpg",
    imageAlt: "Motor inspection bay for claim verification",
  },
  {
    id: "accident-corridors",
    number: "04",
    name: "Accident Scene Inquiries",
    eyebrow: "Incident Corroboration",
    description:
      "Corridor site visits, police GDE/FIR filing cross-checks, local spot canvassing, and chronological reconstruction of reported incidents.",
    href: "/services/accident-investigation",
    ctaLabel: "Explore Accident Checks",
    icon: TriangleAlert,
    image: "/images/service-accident.jpg",
    imageAlt: "Traffic intersection corridor for accident claim verification",
  },
  {
    id: "life-early-death",
    number: "05",
    name: "Life & Early-Death Lines",
    eyebrow: "Life Insurance Vertical",
    description:
      "Discreet verification of municipal death registries, authorised prior health histories, and occupational declarations with respectful conduct.",
    href: "/services/death-claim-investigation",
    ctaLabel: "Explore Death Claim Scope",
    icon: FileHeart,
    image: "/images/service-death.jpg",
    imageAlt: "Respectful archival verification for life insurance claims",
  },
  {
    id: "field-premises",
    number: "06",
    name: "Commercial Field Checks",
    eyebrow: "On-Ground Enquiries",
    description:
      "Physical premises existence checks, business activity confirmation, vicinity enquiries, and voluntary witness interviews across jurisdictions.",
    href: "/services/field-investigation",
    ctaLabel: "Explore Field Verification",
    icon: Compass,
    image: "/images/service-field.jpg",
    imageAlt: "Commercial district streetscape representing field investigation",
  },
  {
    id: "address-kyc",
    number: "07",
    name: "Claimant Address Audits",
    eyebrow: "Occupancy Verification",
    description:
      "In-person residential, workshop, and nominee address corroboration with exterior timestamped location logs and residency confirmation.",
    href: "/services/address-verification",
    ctaLabel: "Explore Address Checks",
    icon: MapPin,
    image: "/images/service-address.jpg",
    imageAlt: "Residential and commercial address facade verification",
  },
  {
    id: "corporate-hr",
    number: "08",
    name: "Corporate Employment",
    eyebrow: "Employer Corroboration",
    description:
      "Authorised confirmation of employment status, income declarations, attendance records, and workplace tenure with HR departments.",
    href: "/services/employment-verification",
    ctaLabel: "Explore Employment Checks",
    icon: BriefcaseBusiness,
    image: "/images/service-employment.jpg",
    imageAlt: "Corporate HR building exterior for employment verification",
  },
  {
    id: "statutory-documents",
    number: "09",
    name: "Document Authentication",
    eyebrow: "Provenance Verification",
    description:
      "Issuing-office validation of municipal certificates, invoices, licensing abstracts, and statutory records to flag altered filings.",
    href: "/services/document-verification",
    ctaLabel: "Explore Document Checks",
    icon: FileCheck2,
    image: "/images/service-document.jpg",
    imageAlt: "Official archive folders for document provenance verification",
  },
  {
    id: "insurance-siu",
    number: "10",
    name: "Insurance Carrier & SIU",
    eyebrow: "Carrier Governance",
    description:
      "Dedicated investigative workflows serving leading health, general, and life insurance carriers with zero-contingency evidentiary dossiers.",
    href: "/industries#insurer-portfolio",
    ctaLabel: "View 10 Empanelled Insurers",
    icon: ShieldCheck,
    image: "/images/industry-insurance.jpg",
    imageAlt: "Insurance corporate tower representing institutional partnerships",
  },
  {
    id: "enterprise-risk",
    number: "11",
    name: "Corporate Risk & Fleet",
    eyebrow: "Enterprise Risk Vertical",
    description:
      "Targeted fact-finding for self-insured fleets, commercial transit hubs, and compliance committees resolving liability questions.",
    href: "/industries",
    ctaLabel: "Explore Enterprise Sectors",
    icon: Landmark,
    image: "/images/industry-corporate.jpg",
    imageAlt: "Corporate risk governance boardroom",
  },
  {
    id: "legal-intermediaries",
    number: "12",
    name: "Counsel & Intermediaries",
    eyebrow: "Authorised Institutions",
    description:
      "Source-attributed factual briefs and primary exhibit logs compiled for licensed brokers, coverholders, and defense counsel.",
    href: "/industries",
    ctaLabel: "Explore Sector Mandates",
    icon: Scale,
    image: "/images/about-approach.jpg",
    imageAlt: "Structured analytical review table for legal and institutional clients",
  },
];

export default function DnaVerticalsShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const isHoveredRef = useRef(false);
  const isInteractingRef = useRef(false);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scroll only horizontally inside trackRef so window vertical scroll is never hijacked
  const scrollToCardHorizontally = useCallback((index: number) => {
    const cardEl = cardRefs.current[index];
    const trackEl = trackRef.current;
    if (!cardEl || !trackEl) return;

    const cardLeft = cardEl.offsetLeft;
    const cardRight = cardLeft + cardEl.offsetWidth;
    const viewLeft = trackEl.scrollLeft;
    const viewRight = viewLeft + trackEl.clientWidth;

    if (index === 0 && viewLeft === 0) return;

    if (cardLeft < viewLeft + 12 || cardRight > viewRight - 12) {
      const centeredLeft = cardLeft - (trackEl.clientWidth - cardEl.offsetWidth) / 2;
      trackEl.scrollTo({
        left: Math.max(0, centeredLeft),
        behavior: "smooth",
      });
    }
  }, []);

  useEffect(() => {
    scrollToCardHorizontally(activeIndex);
  }, [activeIndex, scrollToCardHorizontally]);

  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
    };
  }, []);

  const triggerInteractionPause = useCallback((durationMs = 3500) => {
    isInteractingRef.current = true;
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    pauseTimeoutRef.current = setTimeout(() => {
      isInteractingRef.current = false;
    }, durationMs);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      if (isHoveredRef.current || isInteractingRef.current) return;
      setActiveIndex((prev) => (prev + 1) % VERIFICATION_VERTICALS.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const handleCardHover = useCallback((index: number) => {
    isHoveredRef.current = true;
    setActiveIndex(index);
  }, []);

  const handlePrev = useCallback(() => {
    triggerInteractionPause(4000);
    setActiveIndex((prev) =>
      prev === 0 ? VERIFICATION_VERTICALS.length - 1 : prev - 1
    );
  }, [triggerInteractionPause]);

  const handleNext = useCallback(() => {
    triggerInteractionPause(4000);
    setActiveIndex((prev) => (prev + 1) % VERIFICATION_VERTICALS.length);
  }, [triggerInteractionPause]);

  const handleCardClick = useCallback(
    (index: number) => {
      triggerInteractionPause(4500);
      setActiveIndex(index);
    },
    [triggerInteractionPause]
  );

  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    isInteractingRef.current = true;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (diff > 50) {
        handleNext();
      } else if (diff < -50) {
        handlePrev();
      }
    }
    touchStartX.current = null;
    triggerInteractionPause(3000);
  };

  const activeVertical = VERIFICATION_VERTICALS[activeIndex] || VERIFICATION_VERTICALS[0];

  return (
    <section
      id="verticals-showcase"
      className="relative z-10 w-full bg-white py-14 sm:py-18 lg:py-24 border-t border-b border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 1. TOP HEADER */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: DIGI_EASE }}
            className="font-editorial-serif font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.12] sm:leading-[1.1] text-center text-balance max-w-4xl mx-auto mb-4 sm:mb-5"
          >
            Investigation Solutions That Deliver{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#2FE0D0]">
              Objective Evidentiary Clarity
            </span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: DIGI_EASE }}
            className="font-sans text-base sm:text-lg md:text-[1.125rem] text-[#0B1D3A]/75 font-normal leading-relaxed max-w-2xl mx-auto text-center"
          >
            Engineered for strict statutory discipline — DNA Professional Investigation Agency
            delivers primary-source verification connecting claims workflows across 12 specialized
            insurance, field, and institutional verticals.
          </motion.p>
        </div>

        {/* 2. INTERACTIVE HORIZONTAL EXPANDING ACCORDION TRACK */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          className="relative w-full"
        >
          <div
            ref={trackRef}
            className="flex flex-row items-stretch gap-3 sm:gap-4 h-[460px] sm:h-[490px] lg:h-[510px] w-full overflow-x-auto py-2 px-1 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {VERIFICATION_VERTICALS.map((item, index) => {
              const isActive = index === activeIndex;
              const IconComp = item.icon;

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  onMouseEnter={() => handleCardHover(index)}
                  onClick={() => handleCardClick(index)}
                  className={`group relative rounded-3xl overflow-hidden cursor-pointer transition-[flex,min-width,max-width,width] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isActive
                      ? "flex-[4] min-w-[300px] sm:min-w-[420px] md:min-w-[480px] lg:min-w-[520px] max-w-[560px] shadow-[0_16px_36px_rgba(11,29,58,0.22)] ring-2 ring-[#2FE0D0]/70"
                      : "flex-1 min-w-[68px] sm:min-w-[78px] md:min-w-[88px] lg:min-w-[96px] max-w-[110px] shadow-sm hover:shadow-md border border-slate-200/80 hover:border-slate-300"
                  }`}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0 w-full h-full">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes={isActive ? "(max-width: 768px) 90vw, 560px" : "110px"}
                      priority={index < 3}
                      className={`object-cover transition-transform duration-700 ${
                        isActive ? "scale-105" : "scale-100 group-hover:scale-105"
                      }`}
                    />

                    {/* Gradient Overlay for Readability */}
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isActive
                          ? "bg-gradient-to-t from-[#0B1D3A]/95 via-[#0B1D3A]/60 to-[#0B1D3A]/25"
                          : "bg-gradient-to-t from-[#0B1D3A]/95 via-[#0B1D3A]/75 to-[#0B1D3A]/50 group-hover:from-[#0B1D3A]/90 group-hover:via-[#0B1D3A]/65"
                      }`}
                    />

                    {isActive && (
                      <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-[#2FE0D0]/20 blur-[50px] pointer-events-none" />
                    )}
                  </div>

                  {/* Card Inner Content */}
                  <div className="relative z-10 w-full h-full p-4 sm:p-6 flex flex-col justify-between">
                    <div
                      className={`flex items-center w-full ${
                        isActive ? "justify-end" : "justify-center"
                      }`}
                    >
                      <div
                        className={`rounded-full flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? "w-9 h-9 sm:w-10 sm:h-10 bg-white/15 backdrop-blur-md border border-white/20 text-[#2FE0D0]"
                            : "w-8 h-8 bg-white/10 text-white/75"
                        }`}
                      >
                        <IconComp size={isActive ? 19 : 16} />
                      </div>
                    </div>

                    {isActive ? (
                      <div className="flex flex-col justify-end mt-auto pt-6 text-white transition-opacity duration-300 opacity-100">
                        <div className="inline-flex items-center gap-2 mb-2 text-xs font-bold tracking-widest text-[#2FE0D0] uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0] animate-pulse" />
                          <span>{item.eyebrow}</span>
                        </div>

                        <h3 className="font-editorial-serif font-serif font-bold text-2xl sm:text-3xl lg:text-[2rem] text-white tracking-tight leading-tight mb-3">
                          {item.name}
                        </h3>

                        <p className="font-sans text-xs sm:text-sm md:text-[0.9375rem] text-white/85 font-normal leading-relaxed line-clamp-3 mb-5 max-w-lg">
                          {item.description}
                        </p>

                        <div>
                          <Link
                            href={item.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0B1D3A] text-xs sm:text-sm font-bold tracking-wide shadow-md hover:bg-[#2FE0D0] hover:text-[#0B1D3A] transition-all duration-300 hover:gap-3 group/btn"
                          >
                            <span>{item.ctaLabel}</span>
                            <ArrowRight
                              size={15}
                              className="transition-transform duration-300 group-hover/btn:translate-x-1"
                            />
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-end h-full pb-4 text-center">
                        <div
                          style={{
                            writingMode: "vertical-rl",
                            transform: "rotate(180deg)",
                          }}
                          className="font-sans font-bold tracking-wider text-xs sm:text-sm text-white/85 group-hover:text-white transition-colors whitespace-nowrap mt-auto"
                        >
                          {item.name}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. PAGINATION, CURRENT CARD INDICATOR & CONTROLS */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200/80">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#0B1D3A]">
            <span className="w-2 h-2 rounded-full bg-[#2FE0D0] animate-pulse" />
            <span className="font-bold text-[#2563EB]">
              ACTIVE {activeVertical.number} / {VERIFICATION_VERTICALS.length}:
            </span>
            <span className="font-semibold text-[#0B1D3A]">{activeVertical.name}</span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {VERIFICATION_VERTICALS.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleCardClick(idx)}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    isCurrent
                      ? "w-6 sm:w-7 h-2.5 bg-[#2563EB]"
                      : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-[#CBDDF5] hover:bg-[#93C5FD]"
                  }`}
                  aria-label={`Jump to ${item.name}`}
                  title={`${item.number}. ${item.name}`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous vertical"
              className="w-10 h-10 rounded-full border border-[#CBDDF5] bg-white text-[#0B1D3A] flex items-center justify-center shadow-xs transition-all duration-200 hover:bg-[#0B1D3A] hover:text-white hover:border-[#0B1D3A] cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next vertical"
              className="w-10 h-10 rounded-full border border-[#CBDDF5] bg-white text-[#0B1D3A] flex items-center justify-center shadow-xs transition-all duration-200 hover:bg-[#0B1D3A] hover:text-white hover:border-[#0B1D3A] cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
