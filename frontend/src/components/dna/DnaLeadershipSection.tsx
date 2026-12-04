"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { DIGI_EASE } from "@/components/common/RevealAnimation";

export function DnaLeadershipSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="leadership"
      className="relative overflow-hidden py-20 sm:py-24 md:py-28 bg-white text-[#1D2F4F] border-b border-black/[0.06]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADING */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-24 lg:mb-28"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: DIGI_EASE }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-3">
            Agency Leadership
          </p>
          <h2 className="font-editorial-serif font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] text-[#0B1D3A] tracking-[-0.02em] leading-[1.08]">
            The Leadership Behind DNA
          </h2>
          <p className="mt-4 sm:mt-5 text-[14px] sm:text-[15.5px] md:text-base text-[#1D2F4F]/75 leading-[1.8] font-normal tracking-[0.005em] max-w-xl mx-auto">
            Dedicated executive stewardship committed to factual precision, discreet verification,
            and unwavering statutory discipline.
          </p>
        </motion.div>

        {/* LEADERSHIP PROFILES */}
        <div className="space-y-20 sm:space-y-28 lg:space-y-32">
          {/* PROFILE 1: DR. LOKENDRA SINGH RAJPUT — CEO (Image LEFT | Text RIGHT) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 lg:gap-20 items-center">
            <motion.div
              className="md:col-span-5 flex justify-center md:justify-start"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, x: -20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, ease: DIGI_EASE }}
            >
              <div className="relative group w-full max-w-[320px] sm:max-w-[360px] md:max-w-[380px] lg:max-w-[420px] aspect-[4/5] rounded-t-full rounded-b-2xl sm:rounded-b-3xl overflow-hidden border-[6px] sm:border-8 border-white shadow-[0_20px_50px_rgba(11,29,58,0.12)] bg-slate-100 transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(37,99,235,0.16)]">
                <Image
                  src="/images/ceo-lokendra.jpg"
                  alt="Dr. Lokendra Singh Rajput — Chief Executive Officer (CEO)"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 420px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </motion.div>

            <motion.div
              className="md:col-span-7 flex flex-col justify-center items-center md:items-start text-center md:text-left"
              initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.08, ease: DIGI_EASE }}
            >
              <h3 className="font-editorial-serif font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3rem] text-[#0B1D3A] font-bold tracking-tight leading-[1.15] mb-2 sm:mb-2.5">
                Dr. Lokendra Singh Rajput
              </h3>

              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase mb-4">
                CHIEF EXECUTIVE OFFICER (CEO)
              </p>

              <div className="w-14 sm:w-16 h-[2px] bg-[#2563EB] mb-5 sm:mb-6" />

              <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#0B1D3A]/90 font-medium leading-[1.75] tracking-[0.005em] max-w-xl">
                Serving as Chief Executive Officer of DNA Professional Investigation Agency, Dr.
                Lokendra Singh Rajput guides institutional client partnerships, investigative
                integrity governance, and objective evidentiary standards—ensuring insurers, TPAs,
                and corporate risk teams receive clear, impartial findings on every referral.
              </p>
            </motion.div>
          </div>

          {/* PROFILE 2: PRIYANKA KOURAV — MD (Text LEFT | Image RIGHT) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 lg:gap-20 items-center">
            <motion.div
              className="order-2 md:order-1 md:col-span-7 flex flex-col justify-center items-center md:items-start text-center md:text-left"
              initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.08, ease: DIGI_EASE }}
            >
              <h3 className="font-editorial-serif font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3rem] text-[#0B1D3A] font-bold tracking-tight leading-[1.15] mb-2 sm:mb-2.5">
                Priyanka Kourav
              </h3>

              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase mb-4">
                MANAGING DIRECTOR (MD)
              </p>

              <div className="w-14 sm:w-16 h-[2px] bg-[#2563EB] mb-5 sm:mb-6" />

              <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#0B1D3A]/90 font-medium leading-[1.75] tracking-[0.005em] max-w-xl">
                As Managing Director, Priyanka Kourav oversees operational execution, regional field
                coordination, and confidential case stewardship across health, hospital, motor,
                life, and verification workflows—upholding disciplined timelines and rigorous quality
                review before report delivery.
              </p>
            </motion.div>

            <motion.div
              className="order-1 md:order-2 md:col-span-5 flex justify-center md:justify-end"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, x: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, ease: DIGI_EASE }}
            >
              <div className="relative group w-full max-w-[320px] sm:max-w-[360px] md:max-w-[380px] lg:max-w-[420px] aspect-[4/5] rounded-t-full rounded-b-2xl sm:rounded-b-3xl overflow-hidden border-[6px] sm:border-8 border-white shadow-[0_20px_50px_rgba(11,29,58,0.12)] bg-slate-100 transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(37,99,235,0.16)]">
                <Image
                  src="/images/md-priyanka.jpg"
                  alt="Priyanka Kourav — Managing Director (MD)"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 420px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
