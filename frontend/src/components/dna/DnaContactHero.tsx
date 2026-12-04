"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";
import { DIGI_EASE } from "@/components/common/RevealAnimation";

export function DnaContactHero({
  subtitle,
}: {
  eyebrow?: string;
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

  const contactCards = [
    {
      title: "Visit Us",
      icon: MapPin,
      lines: [
        "Suite / Floor, Corporate Business Centre",
        "City, PIN Code",
        "Registered office address placeholder",
      ],
      linkText: "Jump to enquiry desk",
      href: "#send-us-message",
      scroll: true,
    },
    {
      title: "Phone",
      icon: Phone,
      lines: [
        "+91 (000) 000-0000",
        "Monday – Saturday · Business Hours",
        "Direct intake telephone placeholder",
      ],
      linkText: "Submit scoping request",
      href: "#send-us-message",
      scroll: true,
    },
    {
      title: "Email",
      icon: Mail,
      lines: [
        "enquiries@agency-domain.example",
        "1-business-day scoping review",
        "Authorised insurer & TPA intake",
      ],
      linkText: "View 9 investigation services",
      href: "/services",
      scroll: false,
    },
  ];

  return (
    <section
      id="get-in-touch"
      className="scroll-mt-24 relative w-full min-h-[85vh] lg:min-h-[90vh] pt-32 pb-24 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32 overflow-hidden flex flex-col justify-center selection:bg-[#2FE0D0]/30 selection:text-[#0B1D3A]"
    >
      {/* Full-width video background matching Home Hero */}
      <HeroVideoBackground
        overlayClassName="absolute inset-0 bg-white/10 sm:bg-white/5 pointer-events-none"
        bottomFadeClassName="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none"
      />

      <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10 my-auto">
        {/* Two-Column Editorial Grid Matching Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
          {/* LEFT SIDE: CLEAN TWO-LINE EDITORIAL SERIF HEADLINE */}
          <motion.div
            className="lg:col-span-6 flex flex-col justify-start text-left"
            initial={shouldReduceMotion ? false : { opacity: 0.85, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: DIGI_EASE }}
          >
            <h1 className="font-editorial-serif font-serif text-4xl sm:text-5xl md:text-[3.75rem] lg:text-[4.35rem] xl:text-[4.85rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.12] sm:leading-[1.08] text-left">
              <span className="font-normal block">Get in Touch</span>
              <span className="font-bold block sm:whitespace-nowrap">with Our Team</span>
            </h1>
          </motion.div>

          {/* RIGHT SIDE: STAGGERED DESCRIPTION & CTAS */}
          <motion.div
            className="lg:col-span-6 flex flex-col justify-start text-left pt-4 sm:pt-6 lg:pt-[155px] xl:pt-[175px]"
            initial={shouldReduceMotion ? false : { opacity: 0.85, y: 12 }}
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
                <span>Send Us Message</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 text-[#2FE0D0] group-hover:translate-x-1"
                />
              </a>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full border border-[#0B1D3A]/25 text-sm font-semibold text-[#0B1D3A] hover:bg-white/80 transition-colors backdrop-blur-xs cursor-pointer"
              >
                <span>View 9 Services</span>
                <ChevronRight size={15} className="text-[#0B1D3A]/60" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* 3 Frosted White Contact Cards Inside Hero Bottom (Exact Reference Row) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.9, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: DIGI_EASE }}
          className="mt-14 sm:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative flex flex-col items-center text-center p-8 sm:p-10 rounded-3xl bg-white/80 backdrop-blur-md border border-slate-200/80 hover:border-slate-300 shadow-[0_4px_20px_rgba(11,29,58,0.03)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0B1D3A]/5 text-[#2563EB] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105">
                  <Icon size={26} strokeWidth={2} />
                </div>

                <h2 className="text-xl font-bold text-[#0B1D3A] mb-3 tracking-tight">
                  {card.title}
                </h2>

                <div className="text-sm space-y-1.5 mb-6 flex-grow leading-relaxed">
                  {card.lines.map((line, i) => (
                    <p
                      key={line}
                      className={i === 0 ? "font-semibold text-[#0B1D3A]" : "text-slate-600"}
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
                    <span className="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5">
                      &rarr;
                    </span>
                  </a>
                ) : (
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1D3A] group-hover:text-[#2563EB] transition-colors mt-auto"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-0 group-hover:opacity-0 group-hover:w-0" />
                    <span>{card.linkText}</span>
                    <span className="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5">
                      &rarr;
                    </span>
                  </Link>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
