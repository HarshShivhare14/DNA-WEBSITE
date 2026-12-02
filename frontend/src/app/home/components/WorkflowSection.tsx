"use client";

import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import {
  RevealHeading,
  RevealDescription,
  DIGI_EASE,
} from "@/components/common/RevealAnimation";
import {
  ArrowRight,
  Building2,
  CarFront,
  CheckCircle,
  Compass,
  FileCheck2,
  FileHeart,
  HeartPulse,
  MapPin,
  Shield,
  TriangleAlert,
  UserCheck,
} from "lucide-react";
import { useEffect, useRef } from "react";

export default function WorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isInteractingRef = useRef(false);
  const interactionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { amount: 0.15, once: false });
  const hasEnteredView = useInView(sectionRef, { amount: 0.05, once: true });

  const scrollToCardIndex = (index: number, smooth = true) => {
    const container = scrollRef.current;
    if (!container) return;

    if (index === 0) {
      container.scrollTo({ left: 0, behavior: smooth ? "smooth" : "instant" });
      return;
    }

    const cardElements = container.children;
    if (!cardElements || !cardElements[index]) return;

    const targetCard = cardElements[index] as HTMLElement;
    const offsetParent = targetCard.offsetParent as HTMLElement | null;
    const targetLeft =
      offsetParent === container
        ? targetCard.offsetLeft
        : targetCard.offsetLeft - container.offsetLeft;

    const maxScroll = container.scrollWidth - container.clientWidth;
    container.scrollTo({
      left: Math.max(0, Math.min(targetLeft, maxScroll)),
      behavior: smooth ? "smooth" : "instant",
    });
  };

  useEffect(() => {
    activeIndexRef.current = 0;
    scrollToCardIndex(0, false);
  }, []);

  useEffect(() => {
    if (!isInView) {
      activeIndexRef.current = 0;
      scrollToCardIndex(0, false);
      return;
    }

    activeIndexRef.current = 0;
    scrollToCardIndex(0, false);

    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      if (isHoveredRef.current || isInteractingRef.current) return;
      const totalCards = scrollRef.current?.children.length || 10;
      const nextIndex = (activeIndexRef.current + 1) % totalCards;
      activeIndexRef.current = nextIndex;
      scrollToCardIndex(nextIndex, true);
    }, 3200);

    return () => clearInterval(interval);
  }, [isInView, shouldReduceMotion]);

  const handleScroll = () => {
    if ((isHoveredRef.current || isInteractingRef.current) && scrollRef.current) {
      const container = scrollRef.current;
      const cardElements = container.children;
      const currentScrollLeft = container.scrollLeft;

      let closestIndex = 0;
      let minDiff = Infinity;

      for (let i = 0; i < cardElements.length; i++) {
        const card = cardElements[i] as HTMLElement;
        const offsetParent = card.offsetParent as HTMLElement | null;
        const cardLeft =
          offsetParent === container
            ? card.offsetLeft
            : card.offsetLeft - container.offsetLeft;
        const diff = Math.abs(currentScrollLeft - cardLeft);
        if (diff < minDiff) {
          minDiff = diff;
          closestIndex = i;
        }
      }
      activeIndexRef.current = closestIndex;
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.06,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: DIGI_EASE,
      },
    },
  };

  const cards = [
    {
      id: "01",
      href: "/services/medical-claim-investigation",
      title: "Medical Claim Investigation",
      desc: "Authorised verification of patient identity, IPD/OPD logs, treatment timelines, discharge summaries, and medical billing.",
      bg: "bg-[#FFF1F2]",
      accent: "text-[#F43F5E]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.85, 0.45] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute w-28 h-28 rounded-full bg-[#F43F5E]/15 blur-xl"
          />
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#F43F5E]/20 flex items-center justify-center"
          >
            <HeartPulse className="w-8 h-8 text-[#F43F5E]" />
          </motion.div>
        </div>
      ),
    },
    {
      id: "02",
      href: "/services/hospital-verification",
      title: "Hospital Verification",
      desc: "Physical premises checks confirming facility existence, inpatient capacity, admission registers, and billing authenticity.",
      bg: "bg-[#ECFDF5]",
      accent: "text-[#10B981]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex flex-col justify-center items-center overflow-hidden rounded-xl bg-white/60 gap-2.5">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ x: -16, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.15, duration: 0.45 }}
              viewport={{ once: true }}
              className="w-4/5 h-9 bg-white rounded-lg shadow-2xs border border-[#10B981]/20 flex items-center px-3.5 justify-between"
            >
              <div className="w-1/2 h-2 bg-emerald-100 rounded-full" />
              <Building2 className="text-[#10B981] w-4 h-4" />
            </motion.div>
          ))}
        </div>
      ),
    },
    {
      id: "03",
      href: "/services/motor-claim-investigation",
      title: "Motor Claim Investigation",
      desc: "Claimant, driver, and vehicle verification, loss-circumstance plausibility, and workshop repair corroboration.",
      bg: "bg-[#EEF2FF]",
      accent: "text-[#6366F1]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute w-32 h-32 rounded-full border-2 border-dashed border-[#6366F1]/25"
          />
          <motion.div
            animate={{ x: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#6366F1]/20 flex items-center justify-center"
          >
            <CarFront className="w-8 h-8 text-[#6366F1]" />
          </motion.div>
        </div>
      ),
    },
    {
      id: "04",
      href: "/services/accident-investigation",
      title: "Accident Investigation",
      desc: "Spot inspections, route-timing correlation, lawful witness canvassing, and circumstantial evidence documentation.",
      bg: "bg-[#E5F3FB]",
      accent: "text-[#2563EB]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          <motion.div
            animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="absolute w-16 h-16 rounded-full border-2 border-[#2563EB]"
          />
          <div className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#2563EB]/20 flex items-center justify-center">
            <TriangleAlert className="w-8 h-8 text-[#2563EB]" />
          </div>
        </div>
      ),
    },
    {
      id: "05",
      href: "/services/death-claim-investigation",
      title: "Death Claim Investigation",
      desc: "Respectful verification of death certificates, hospital and municipal records, and pre-policy factual indicators.",
      bg: "bg-[#FFE9DF]",
      accent: "text-[#EA580C]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#EA580C]/20 flex items-center justify-center"
          >
            <FileHeart className="w-8 h-8 text-[#EA580C]" />
          </motion.div>
        </div>
      ),
    },
    {
      id: "06",
      href: "/services/field-investigation",
      title: "Field Investigation",
      desc: "On-ground location visits, lawful witness enquiries, surrounding-context checks, and timestamped observation logs.",
      bg: "bg-[#E5F7ED]",
      accent: "text-[#059669]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute w-36 h-36 rounded-full border border-[#059669]/25 border-dashed"
          />
          <div className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#059669]/20 flex items-center justify-center">
            <Compass className="w-8 h-8 text-[#059669]" />
          </div>
        </div>
      ),
    },
    {
      id: "07",
      href: "/services/address-verification",
      title: "Address Verification",
      desc: "Physical visit confirmation of residential or business existence, active occupancy, and claimant residence continuity.",
      bg: "bg-[#F3E8FF]",
      accent: "text-[#9333EA]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          {[
            { top: "24%", left: "24%", delay: 0 },
            { top: "48%", left: "62%", delay: 1.2 },
          ].map((pos, i) => (
            <motion.div
              key={i}
              style={{ top: pos.top, left: pos.left }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.2, delay: pos.delay, repeat: Infinity }}
              className="absolute w-11 h-11 bg-white rounded-xl shadow-md border border-[#9333EA]/20 flex items-center justify-center"
            >
              <MapPin className="w-5 h-5 text-[#9333EA]" />
            </motion.div>
          ))}
        </div>
      ),
    },
    {
      id: "08",
      href: "/services/employment-verification",
      title: "Employment Verification",
      desc: "Consent-based verification of employer existence, occupational role, tenure records, and income consistency.",
      bg: "bg-[#EFF6FF]",
      accent: "text-[#3B82F6]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#3B82F6]/20 flex items-center justify-center"
          >
            <UserCheck className="w-8 h-8 text-[#3B82F6]" />
          </motion.div>
        </div>
      ),
    },
    {
      id: "09",
      href: "/services/document-verification",
      title: "Document Verification",
      desc: "Primary-source authenticity and internal consistency verification for submitted certificates, bills, and filings.",
      bg: "bg-[#FFF4E5]",
      accent: "text-[#D97706]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#D97706]/20 flex items-center justify-center"
          >
            <FileCheck2 className="w-8 h-8 text-[#D97706]" />
          </motion.div>
        </div>
      ),
    },
    {
      id: "10",
      href: "/services",
      title: "Objective Evidentiary Reporting",
      desc: "Every verification concludes with a balanced, source-attributed dossier free from contingency bias.",
      bg: "bg-[#FEFCE8]",
      accent: "text-[#CA8A04]",
      visual: (
        <div className="relative w-full h-44 mt-6 flex justify-center items-center overflow-hidden rounded-xl bg-white/60">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-32 h-32 rounded-full border border-dashed border-[#CA8A04]/30"
          />
          <div className="w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#CA8A04]/25 flex items-center justify-center">
            <Shield className="w-8 h-8 text-[#CA8A04]" />
          </div>
          <CheckCircle className="absolute bottom-6 right-12 w-5 h-5 text-[#10B981]" />
        </div>
      ),
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-10 sm:pb-12 md:pb-14 bg-white transition-colors duration-300 relative overflow-x-clip"
    >
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center w-full max-w-4xl lg:max-w-5xl mx-auto mb-8 sm:mb-10 px-2 sm:px-4">
          <RevealHeading
            as="h2"
            duration={0.8}
            once={false}
            className="font-editorial-serif font-serif font-bold text-[1.75rem] sm:text-[2.15rem] md:text-4xl lg:text-[3.25rem] xl:text-[3.75rem] text-[#0B1D3A] tracking-[-0.015em] sm:tracking-[-0.02em] leading-[1.18] sm:leading-[1.14] lg:leading-[1.1] text-center mb-4 sm:mb-5 max-w-4xl lg:max-w-5xl mx-auto [text-wrap:balance]"
          >
            Nine Specialized Investigation Disciplines Under One Mandate
          </RevealHeading>

          <RevealDescription
            duration={0.7}
            delay={0.18}
            once={false}
            className="text-sm sm:text-base md:text-lg text-[#1D2F4F]/75 leading-relaxed max-w-2xl px-2"
          >
            Select any discipline below to inspect its verification scope, field methodology, and
            reporting protocol.
          </RevealDescription>
        </div>

        <motion.div
          ref={scrollRef}
          variants={containerVariants}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          animate={hasEnteredView || shouldReduceMotion ? "visible" : "hidden"}
          onScroll={handleScroll}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onTouchStart={() => {
            isInteractingRef.current = true;
            if (interactionTimeoutRef.current) clearTimeout(interactionTimeoutRef.current);
          }}
          onTouchEnd={() => {
            if (interactionTimeoutRef.current) clearTimeout(interactionTimeoutRef.current);
            interactionTimeoutRef.current = setTimeout(() => {
              isInteractingRef.current = false;
            }, 2500);
          }}
          className="relative flex gap-6 sm:gap-8 overflow-x-auto snap-x snap-proximity scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-6 pt-2 -mx-4 px-4 md:mx-0 md:px-0"
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              variants={cardVariants}
              className="min-w-[85vw] md:min-w-[calc(50%-12.8px)] lg:min-w-[calc(33.333%-17.1px)] snap-center md:snap-start"
            >
              <Link
                href={card.href}
                className={`group flex h-full flex-col p-6 md:p-8 rounded-[22.4px] ${card.bg} border border-white/60 shadow-xs hover:shadow-[0_22px_44px_rgba(17,26,74,0.08)] hover:-translate-y-2 transition-all duration-500`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-4xl font-extrabold opacity-30 group-hover:opacity-50 transition-all duration-300 font-mono ${card.accent}`}
                  >
                    {card.id}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1D3A]/75 group-hover:text-[#2563EB] transition-colors">
                    <span>Learn More</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#111A4A] mb-3 group-hover:text-[#2563EB] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-[#15172B]/85 leading-relaxed flex-grow">{card.desc}</p>
                {card.visual}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-4 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B1D3A]/20 bg-slate-50 px-6 py-3 text-xs sm:text-sm font-bold text-[#0B1D3A] hover:bg-[#0B1D3A] hover:text-white transition-colors"
          >
            <span>View Complete Overview of All 9 Services</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
