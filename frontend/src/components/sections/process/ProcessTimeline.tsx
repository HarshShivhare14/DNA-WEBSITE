'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
} from 'lucide-react';
import type { ProcessTimelineStep } from '@/data/processIndustriesWhyData';
import { cn } from '@/lib/cn';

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

interface ProcessTimelineProps {
  steps: ProcessTimelineStep[];
  dark?: boolean;
}

export function ProcessTimeline({ steps, dark = true }: ProcessTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const progressLine = progressLineRef.current;
    if (!container || !progressLine) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: 0.6,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-5xl">
      {/* Background Spine */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute top-4 bottom-4 left-5 w-0.5 lg:left-1/2 lg:-translate-x-1/2',
          dark ? 'bg-white/10' : 'bg-border-subtle'
        )}
      />
      {/* Animated Progress Spine */}
      <div
        ref={progressLineRef}
        aria-hidden="true"
        className="absolute top-4 bottom-4 left-5 w-0.5 origin-top bg-gradient-to-b from-cyan via-royal to-cyan lg:left-1/2 lg:-translate-x-1/2"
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
              {/* Timeline Node Marker */}
              <div
                aria-hidden="true"
                className={cn(
                  'absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 font-mono text-xs font-bold shadow-md lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2',
                  dark
                    ? 'border-cyan bg-navy text-cyan shadow-[0_0_20px_rgba(0,200,255,0.28)]'
                    : 'border-royal bg-white text-royal shadow-[0_8px_20px_rgba(21,94,239,0.18)]'
                )}
              >
                {item.step}
              </div>

              {/* Card Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className={cn(
                  isLeft ? 'lg:col-start-1 lg:pr-4' : 'lg:col-start-2 lg:pl-4'
                )}
              >
                <div
                  className={cn(
                    'rounded-2xl border p-6 transition-colors duration-250',
                    dark
                      ? 'border-white/12 bg-navy-elevated/95 text-white hover:border-cyan/45'
                      : 'border-border-subtle bg-white text-ink shadow-[var(--shadow-card)] hover:border-royal/40'
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-heading text-[11px] font-semibold uppercase tracking-wider',
                        dark
                          ? 'border border-cyan/25 bg-cyan/10 text-cyan'
                          : 'border border-royal/20 bg-royal/10 text-royal'
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.phase}</span>
                    </span>
                    <span
                      className={cn(
                        'font-mono text-xs font-semibold',
                        dark ? 'text-slate-400' : 'text-ink-muted'
                      )}
                    >
                      Step {item.step}
                    </span>
                  </div>

                  <h3
                    className={cn(
                      'mt-4 font-heading text-lg font-bold tracking-tight',
                      dark ? 'text-white' : 'text-navy'
                    )}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-2 text-sm leading-relaxed',
                      dark ? 'text-slate-300' : 'text-ink-secondary'
                    )}
                  >
                    {item.description}
                  </p>
                  <p
                    className={cn(
                      'mt-4 border-t pt-3 font-mono text-[11px]',
                      dark
                        ? 'border-white/10 text-cyan/90'
                        : 'border-border-subtle text-royal'
                    )}
                  >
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
