"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronUp,
  ChevronDown,
  Inbox,
  ShieldCheck,
  SearchCheck,
  ClipboardCheck,
  FileCheck2,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";

const PROCESS_CAROUSEL_STEPS = [
  {
    number: "1",
    title: "Enquiry & Intake Screening",
    desc: "Receive the confidential client referral, verify jurisdiction and service line requirements, and screen for potential conflicts of interest.",
    icon: Inbox,
    image: "/images/service-medical.jpg",
    imageAlt: "Medical records review intake desk",
  },
  {
    number: "2",
    title: "Scope & Authorisation Review",
    desc: "Confirm exact factual verification questions and confirm applicable client mandates, written consents, and statutory scope boundaries.",
    icon: ShieldCheck,
    image: "/images/service-hospital.jpg",
    imageAlt: "Hospital exterior representing facility verification authorisation",
  },
  {
    number: "3",
    title: "Field & Institutional Checks",
    desc: "Execute on-ground visits, premises verification, hospital or municipal record authentication, and voluntary witness enquiries discreetly.",
    icon: SearchCheck,
    image: "/images/service-motor.jpg",
    imageAlt: "Motor inspection bay representing field verification",
  },
  {
    number: "4",
    title: "Findings Review & Corroboration",
    desc: "Cross-check timestamps, primary exhibits, and observations internally—separating verified facts strictly from assumptions.",
    icon: ClipboardCheck,
    image: "/images/service-field.jpg",
    imageAlt: "Field streetscape verification review",
  },
  {
    number: "5",
    title: "Objective Report Delivery",
    desc: "Compile a neutral, chronological evidentiary dossier with source attribution and deliver exclusively to the authorised client desk.",
    icon: FileCheck2,
    image: "/images/service-document.jpg",
    imageAlt: "Archival verification folders representing structured report delivery",
  },
];

const SLIDES = [
  PROCESS_CAROUSEL_STEPS[PROCESS_CAROUSEL_STEPS.length - 1],
  ...PROCESS_CAROUSEL_STEPS,
  PROCESS_CAROUSEL_STEPS[0],
];

export default function TheOpportunitySection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [currentSlide, setCurrentSlide] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const activeStep =
    currentSlide === 0
      ? PROCESS_CAROUSEL_STEPS.length - 1
      : currentSlide === SLIDES.length - 1
      ? 0
      : currentSlide - 1;

  const isCurrentNavy = activeStep % 2 === 1;

  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const touchStartTimeRef = useRef(0);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev >= SLIDES.length - 1) return prev;
      setIsTransitioning(true);
      return prev + 1;
    });
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev <= 0) return prev;
      setIsTransitioning(true);
      return prev - 1;
    });
  }, []);

  const handleGoTo = useCallback((index: number) => {
    setIsTransitioning(true);
    setCurrentSlide(index + 1);
  }, []);

  const handleTransitionEnd = useCallback(() => {
    if (currentSlide === SLIDES.length - 1) {
      setIsTransitioning(false);
      setCurrentSlide(1);
    } else if (currentSlide === 0) {
      setIsTransitioning(false);
      setCurrentSlide(PROCESS_CAROUSEL_STEPS.length);
    }
  }, [currentSlide]);

  useEffect(() => {
    if (!isTransitioning) return;
    const fallbackTimer = setTimeout(() => {
      if (currentSlide === SLIDES.length - 1) {
        setIsTransitioning(false);
        setCurrentSlide(1);
      } else if (currentSlide === 0) {
        setIsTransitioning(false);
        setCurrentSlide(PROCESS_CAROUSEL_STEPS.length);
      }
    }, 550);
    return () => clearTimeout(fallbackTimer);
  }, [currentSlide, isTransitioning]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => setIsInView(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (isHovered || !isInView || shouldReduceMotion) return;
    const timer = setInterval(() => handleNext(), 2400);
    return () => clearInterval(timer);
  }, [isHovered, isInView, shouldReduceMotion, handleNext, currentSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    touchStartTimeRef.current = Date.now();
    setIsHovered(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsHovered(false);
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const duration = Date.now() - touchStartTimeRef.current;

    if (duration < 400 && Math.abs(deltaY) > 35 && Math.abs(deltaY) > Math.abs(deltaX) * 1.3) {
      if (deltaY < 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") handlePrev();
    else if (e.key === "ArrowDown" || e.key === "ArrowRight") handleNext();
  };

  return (
    <section
      id="investigation-process-overview"
      ref={sectionRef}
      className="relative z-10 w-full bg-white border-t border-slate-100 border-b border-slate-100 pt-10 sm:pt-12 lg:pt-14 pb-8 sm:pb-10 lg:pb-12"
    >
      <div className="w-full max-w-4xl mx-auto text-center pb-5 sm:pb-7 px-4 sm:px-6 lg:px-8">
        <h2 className="font-editorial-serif font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.6rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.1] text-center mb-3 sm:mb-4">
          How Our Investigation Process Works
        </h2>
        <p className="font-sans text-sm sm:text-base md:text-lg text-[#1D2F4F]/80 font-normal leading-relaxed max-w-2xl mx-auto text-center">
          Every assignment moves through structured authorisation checks, discreet primary-source
          verification, and neutral report delivery.
        </p>
      </div>

      <div className="relative w-full max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={containerRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Investigation Process Steps"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={handleNext}
          className="relative w-full h-[310px] sm:h-[305px] md:h-[320px] lg:h-[335px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-[0_16px_44px_rgba(11,29,58,0.12)] border border-slate-100 select-none group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#5B7CF0]/40"
          title="Click to advance to the next stage"
        >
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateY(-${currentSlide * 100}%)`,
              transition:
                !shouldReduceMotion && isTransitioning
                  ? "transform 500ms cubic-bezier(0.25, 1, 0.5, 1)"
                  : "none",
            }}
            className="flex flex-col w-full h-full will-change-transform"
          >
            {SLIDES.map((step, idx) => {
              const originalIndex =
                idx === 0
                  ? PROCESS_CAROUSEL_STEPS.length - 1
                  : idx === SLIDES.length - 1
                  ? 0
                  : idx - 1;
              const isNavy = originalIndex % 2 === 1;
              const IconComponent = step.icon;

              return (
                <div
                  key={`${step.number}-${idx}`}
                  className={`w-full h-full flex-shrink-0 flex flex-col justify-center ${
                    isNavy ? "bg-[#0B1D3A] text-white" : "bg-[#E8F4FD] text-[#0B1D3A]"
                  }`}
                >
                  <div className="w-full mx-auto px-5 sm:px-7 sm:pr-14 md:px-9 md:pr-16 lg:px-12 lg:pr-16 flex items-center h-full py-4 pb-8 sm:py-4">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-center w-full">
                      <div className="md:col-span-2 flex items-center justify-start">
                        <span
                          className={`font-sans font-black text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6rem] leading-none tracking-tight select-none ${
                            isNavy ? "text-white" : "text-[#0B1D3A]"
                          }`}
                        >
                          {step.number}
                        </span>
                      </div>

                      <div className="md:col-span-6 flex flex-col justify-center text-left">
                        <div className="flex items-center gap-2.5 sm:gap-3 mb-2">
                          <div
                            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${
                              isNavy
                                ? "bg-white/10 border border-white/20 text-[#2FE0D0]"
                                : "bg-white border border-[#3B82F6]/30 text-[#2563EB]"
                            }`}
                          >
                            <IconComponent size={19} />
                          </div>
                          <h3
                            className={`font-editorial-serif font-serif font-bold text-xl sm:text-2xl md:text-[1.65rem] lg:text-[1.95rem] tracking-tight leading-[1.15] ${
                              isNavy ? "text-white" : "text-[#0B1D3A]"
                            }`}
                          >
                            {step.title}
                          </h3>
                        </div>

                        <p
                          className={`font-sans text-xs sm:text-sm md:text-[0.9375rem] font-normal leading-[1.55] max-w-lg ${
                            isNavy ? "text-white/85" : "text-[#1D2F4F]/85"
                          }`}
                        >
                          {step.desc}
                        </p>
                      </div>

                      <div className="hidden md:flex md:col-span-4 justify-end items-center">
                        <div
                          className={`relative overflow-hidden rounded-xl sm:rounded-2xl w-full max-w-[210px] lg:max-w-[245px] aspect-[16/10] shadow-[0_10px_28px_rgba(11,29,58,0.14)] border-2 ${
                            isNavy ? "border-white/20" : "border-white"
                          }`}
                        >
                          <Image
                            src={step.image}
                            alt={step.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 210px, 245px"
                            className="object-cover object-center"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                          <span
                            className={`absolute top-2 left-2 px-2 py-0.5 rounded-full backdrop-blur-md text-[9px] font-bold tracking-wider uppercase border ${
                              isNavy
                                ? "bg-[#0B1D3A]/75 text-[#2FE0D0] border-white/20"
                                : "bg-white/85 text-[#0B1D3A] border-slate-200/80"
                            }`}
                          >
                            Stage 0{step.number}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden sm:flex flex-col gap-2 absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20">
            <button
              type="button"
              aria-label="Previous stage"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all opacity-75 hover:opacity-100 backdrop-blur-md shadow-md ${
                isCurrentNavy
                  ? "bg-white/15 hover:bg-white/25 text-white border border-white/20"
                  : "bg-slate-900/10 hover:bg-slate-900/20 text-[#0B1D3A] border border-slate-900/15"
              }`}
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next stage"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all opacity-75 hover:opacity-100 backdrop-blur-md shadow-md ${
                isCurrentNavy
                  ? "bg-white/15 hover:bg-white/25 text-white border border-white/20"
                  : "bg-slate-900/10 hover:bg-slate-900/20 text-[#0B1D3A] border border-slate-900/15"
              }`}
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-3 right-4 sm:right-8 z-20 flex items-center gap-1.5">
            {PROCESS_CAROUSEL_STEPS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to stage ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleGoTo(i);
                }}
                className={`transition-all duration-300 rounded-full h-1.5 ${
                  activeStep === i
                    ? "w-8 bg-[#2FE0D0]"
                    : isCurrentNavy
                    ? "w-2.5 bg-white/40 hover:bg-white/70"
                    : "w-2.5 bg-slate-400/50 hover:bg-slate-500/80"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-7 flex justify-center">
          <Link
            href="/investigation-process"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2563EB] hover:text-[#0B1D3A] transition-colors group"
          >
            <span>Explore Our Complete 9-Step Visual Process Timeline</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
