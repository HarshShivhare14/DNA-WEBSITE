"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FileText,
  Inbox,
  SearchCheck,
  Send,
  ShieldCheck,
} from "lucide-react";
import type { ProcessTimelineStep } from "@/data/dna/processIndustriesWhyData";
import { DIGI_EASE } from "@/components/common/RevealAnimation";

gsap.registerPlugin(ScrollTrigger);

const stepIcons = [
  Inbox,
  FileText,
  ShieldCheck,
  Compass,
  SearchCheck,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Send,
];

export function DnaProcessTimeline({ steps }: { steps: ProcessTimelineStep[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const progressLine = progressLineRef.current;
    if (!container || !progressLine) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 78%",
            end: "bottom 82%",
            scrub: 0.6,
          },
        }
      );
    }, container);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-5xl">
      <div
        aria-hidden="true"
        className="absolute top-4 bottom-4 left-5 w-0.5 bg-white/12 lg:left-1/2 lg:-translate-x-1/2"
      />
      <div
        ref={progressLineRef}
        aria-hidden="true"
        className="absolute top-4 bottom-4 left-5 w-0.5 origin-top bg-gradient-to-b from-[#2FE0D0] via-[#5B7CF0] to-[#2FE0D0] lg:left-1/2 lg:-translate-x-1/2"
      />

      <ol className="space-y-8 lg:space-y-10">
        {steps.map((item, index) => {
          const Icon = stepIcons[index % stepIcons.length] ?? ShieldCheck;
          const isLeft = index % 2 === 0;

          return (
            <li
              key={item.step}
              className="relative grid items-center gap-6 pl-14 lg:grid-cols-2 lg:gap-14 lg:pl-0"
            >
              <div
                aria-hidden="true"
                className="absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#2FE0D0] bg-[#0B1D3A] font-mono text-xs font-bold text-[#2FE0D0] shadow-[0_0_20px_rgba(47,224,208,0.28)] lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2"
              >
                {item.step}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: 0.04, ease: DIGI_EASE }}
                className={isLeft ? "lg:col-start-1 lg:pr-4" : "lg:col-start-2 lg:pl-4"}
              >
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-6 text-white transition-colors duration-250 hover:border-[#2FE0D0]/45">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2FE0D0]/25 bg-[#2FE0D0]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2FE0D0]">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.phase}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      Step {item.step}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                  <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#8FD5F1]">
                    {item.controlNote}
                  </p>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
