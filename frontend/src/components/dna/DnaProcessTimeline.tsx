"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
import { cn } from "@/lib/cn";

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

type PhaseFilter = "All" | ProcessTimelineStep["phase"];

const PHASE_FILTERS: Array<{ label: string; value: PhaseFilter }> = [
  { label: "All 9 Stages", value: "All" },
  { label: "Intake & Authorization", value: "Intake & Authorization" },
  { label: "Field & Fact Verification", value: "Field & Fact Verification" },
  { label: "Review & Reporting", value: "Review & Reporting" },
];

export function DnaProcessTimeline({ steps }: { steps: ProcessTimelineStep[] }) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedPhase, setSelectedPhase] = useState<PhaseFilter>("All");
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const visibleSteps = useMemo(() => {
    if (selectedPhase === "All") return steps;
    return steps.filter((step) => step.phase === selectedPhase);
  }, [selectedPhase, steps]);

  useEffect(() => {
    const container = containerRef.current;
    const progressLine = progressLineRef.current;
    if (!container || !progressLine) return;

    if (shouldReduceMotion) {
      gsap.set(progressLine, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 80%",
            scrub: 0.5,
          },
        }
      );
    }, container);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [selectedPhase, shouldReduceMotion]);

  return (
    <div className="space-y-12">
      {/* Phase Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/12 pb-6">
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter workflow by operational phase">
          {PHASE_FILTERS.map((filter) => {
            const active = selectedPhase === filter.value;
            const count =
              filter.value === "All"
                ? steps.length
                : steps.filter((s) => s.phase === filter.value).length;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setSelectedPhase(filter.value)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-[#2FE0D0] text-[#0B1D3A] shadow-[0_0_24px_rgba(47,224,208,0.3)]"
                    : "border border-white/15 bg-white/[0.06] text-slate-200 hover:bg-white/[0.12] hover:text-white"
                )}
              >
                <span>{filter.label}</span>
                <span
                  className={cn(
                    "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-bold",
                    active ? "bg-[#0B1D3A]/15 text-[#0B1D3A]" : "bg-white/10 text-[#8FD5F1]"
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-slate-300">
          Showing <span className="font-mono font-bold text-[#2FE0D0]">{visibleSteps.length}</span>{" "}
          of {steps.length} stages
        </p>
      </div>

      {/* Vertical Glowing Timeline */}
      <div ref={containerRef} className="relative mx-auto max-w-5xl">
        <div
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-5 w-0.5 bg-white/15 lg:left-1/2 lg:-translate-x-1/2"
        />
        <div
          ref={progressLineRef}
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-5 w-0.5 origin-top bg-gradient-to-b from-[#2FE0D0] via-[#5B7CF0] to-[#2FE0D0] lg:left-1/2 lg:-translate-x-1/2"
        />

        <ol className="space-y-8 lg:space-y-10">
          {visibleSteps.map((item, index) => {
            const numericIndex = Math.max(0, Number.parseInt(item.step, 10) - 1);
            const Icon = stepIcons[numericIndex % stepIcons.length] ?? ShieldCheck;
            const isLeft = index % 2 === 0;

            return (
              <li
                key={item.step}
                className="relative grid items-center gap-6 pl-14 lg:grid-cols-2 lg:gap-14 lg:pl-0"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#2FE0D0] bg-[#0B1D3A] font-mono text-xs font-bold text-[#2FE0D0] shadow-[0_0_20px_rgba(47,224,208,0.3)] lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2"
                >
                  {item.step}
                </div>

                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0.85, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, ease: DIGI_EASE }}
                  className={isLeft ? "lg:col-start-1 lg:pr-4" : "lg:col-start-2 lg:pl-4"}
                >
                  <div className="rounded-2xl border border-white/15 bg-[#122646] p-6 sm:p-7 text-white shadow-[0_14px_34px_rgba(4,12,26,0.35)] transition-all duration-300 hover:border-[#2FE0D0]/50 hover:bg-[#152D52]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2FE0D0]/30 bg-[#2FE0D0]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2FE0D0]">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{item.phase}</span>
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-300">
                        Step {item.step}
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial-serif font-serif text-xl sm:text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-200/90">
                      {item.description}
                    </p>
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
    </div>
  );
}
