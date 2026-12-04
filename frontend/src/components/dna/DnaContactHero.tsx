"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Clock3, Lock, Mail, MapPin, Phone } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";
import { DnaBreadcrumb } from "@/components/dna/DnaBreadcrumb";
import { DIGI_EASE } from "@/components/common/RevealAnimation";

export function DnaContactHero({
  eyebrow,
  subtitle,
}: {
  eyebrow: string;
  headline?: string;
  subtitle: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("send-us-message");
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const contactHighlights = [
    {
      title: "Intake Office",
      icon: MapPin,
      lines: [
        "Suite / Floor, Corporate Business Centre",
        "City, PIN Code",
        "Registered office placeholder",
      ],
      linkText: "Jump to enquiry desk",
      href: "#send-us-message",
      scroll: true,
    },
    {
      title: "Intake Telephone",
      icon: Phone,
      lines: [
        "+91 (000) 000-0000",
        "Monday – Saturday · Business Hours",
        "Direct telephone placeholder",
      ],
      linkText: "Submit scoping request",
      href: "#send-us-message",
      scroll: true,
    },
    {
      title: "Confidential Email",
      icon: Mail,
      lines: [
        "enquiries@agency-domain.example",
        "1-business-day initial scoping review",
        "Authorised insurer & TPA intake",
      ],
      linkText: "View 9 investigation services",
      href: "/services",
      scroll: false,
    },
  ];

  return (
    <>
      <section
        id="get-in-touch"
        className="relative w-full min-h-[85vh] lg:min-h-[90vh] pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden flex flex-col justify-center selection:bg-[#2FE0D0]/30 selection:text-[#0B1D3A]"
      >
        <HeroVideoBackground
          overlayClassName="absolute inset-0 bg-white/10 sm:bg-white/5 pointer-events-none"
          bottomFadeClassName="absolute inset-x-0 bottom-0 h-32 sm:h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none"
        />

        <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10 my-auto">
          <div className="mb-4">
            <DnaBreadcrumb items={[{ label: "Contact Us" }]} />
          </div>

          {/* Two-Column Editorial Hero Matching Home Proportions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
            {/* LEFT SIDE: MAIN SERIF HEADLINE */}
            <motion.div
              className="lg:col-span-6 flex flex-col justify-start text-left"
              initial={shouldReduceMotion ? false : { opacity: 0.85, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: DIGI_EASE }}
            >
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/85 border border-[#CBDDF5] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] shadow-2xs backdrop-blur-sm">
                <Lock className="h-3.5 w-3.5" />
                <span>{eyebrow}</span>
              </div>

              <h1 className="font-editorial-serif font-serif text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[3.85rem] xl:text-[4.35rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.1] text-left">
                <span className="font-normal block">Get in Touch</span>
                <span className="font-bold block sm:whitespace-nowrap">With Our Intake Desk</span>
              </h1>
            </motion.div>

            {/* RIGHT SIDE: DESCRIPTION & CTAS */}
            <motion.div
              className="lg:col-span-6 flex flex-col justify-start text-left pt-2 sm:pt-4 lg:pt-[165px] xl:pt-[185px]"
              initial={shouldReduceMotion ? false : { opacity: 0.85, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.05, ease: DIGI_EASE }}
            >
              <p className="font-sans text-[15.5px] sm:text-[16px] lg:text-[16.5px] text-[#0B1D3A] font-semibold leading-[1.75] sm:leading-[1.8] tracking-[0.005em] w-full max-w-[620px] mb-8 text-left">
                {subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full">
                <a
                  href="#send-us-message"
                  onClick={handleScrollToForm}
                  className="group inline-flex items-center justify-center gap-2.5 bg-[#0B1D3A] text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm font-semibold shadow-[0_8px_24px_rgba(11,29,58,0.18)] hover:bg-[#1D2F4F] hover:shadow-xl transition-all duration-200 cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-125" />
                  <span>Send Confidential Enquiry</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 text-[#2FE0D0] group-hover:translate-x-1"
                  />
                </a>

                <Link
                  href="/investigation-process"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full border border-[#0B1D3A]/25 text-sm font-semibold text-[#0B1D3A] hover:bg-white/80 transition-colors backdrop-blur-xs cursor-pointer"
                >
                  <Clock3 size={15} className="text-[#2563EB]" />
                  <span>View 9-Stage Workflow</span>
                  <ChevronRight size={15} className="text-[#0B1D3A]/60" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3 Contact Channel Highlight Cards */}
      <section className="py-12 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {contactHighlights.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative flex flex-col items-center text-center p-7 sm:p-9 rounded-3xl bg-[#F8FBFF] hover:bg-white border border-slate-200/80 hover:border-[#5B7CF0]/40 shadow-[0_6px_24px_rgba(11,29,58,0.04)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-13 h-13 rounded-2xl bg-[#0B1D3A]/5 text-[#2563EB] flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105">
                  <Icon size={24} strokeWidth={2} />
                </div>

                <h2 className="text-xl font-bold text-[#0B1D3A] mb-3 tracking-tight">
                  {card.title}
                </h2>

                <div className="text-sm space-y-1 mb-6 flex-grow leading-relaxed">
                  {card.lines.map((line, i) => (
                    <p
                      key={line}
                      className={i === 0 ? "font-semibold text-[#0B1D3A]" : "text-slate-600 text-xs"}
                    >
                      {line}
                    </p>
                  ))}
                </div>

                {card.scroll ? (
                  <a
                    href={card.href}
                    onClick={handleScrollToForm}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1D3A] group-hover:text-[#2563EB] transition-colors mt-auto"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-0 group-hover:opacity-0 group-hover:w-0" />
                    <span>{card.linkText}</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </a>
                ) : (
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1D3A] group-hover:text-[#2563EB] transition-colors mt-auto"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-0 group-hover:opacity-0 group-hover:w-0" />
                    <span>{card.linkText}</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
