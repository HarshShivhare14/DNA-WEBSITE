"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, MotionValue } from "framer-motion";

const STATEMENT =
  "Desk-only reviews leave critical claim gaps. DNA Professional Investigation Agency delivers primary-source field verification and objective reporting.";

interface WordRevealProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

function WordReveal({ word, range, progress, reducedMotion }: WordRevealProps) {
  const opacity = useTransform(
    progress,
    [range[0] - 0.04, range[0], range[1]],
    [0.18, 0.7, 1]
  );

  const color = useTransform(
    progress,
    [range[0] - 0.04, range[0], range[0] + (range[1] - range[0]) * 0.5, range[1]],
    ["#94A3B8", "#2FE0D0", "#5B7CF0", "#0B1D3A"]
  );

  const filter = useTransform(
    progress,
    [range[0] - 0.04, range[0], range[1]],
    ["blur(3px)", "blur(1px)", "blur(0px)"]
  );

  if (reducedMotion) {
    return <span className="inline-block mr-[0.26em] text-[#0B1D3A]">{word}</span>;
  }

  return (
    <motion.span
      style={{ opacity, color, filter }}
      className="inline-block mr-[0.26em] transition-all duration-75"
    >
      {word}
    </motion.span>
  );
}

export default function ScrollStatementSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const words = STATEMENT.split(" ");
  const total = words.length;

  const glowScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.35]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.35, 0.75, 0.45]);
  const subtitleOpacity = useTransform(scrollYProgress, [0.75, 1], [0, 1]);
  const subtitleY = useTransform(scrollYProgress, [0.75, 1], [15, 0]);

  return (
    <section
      ref={containerRef}
      className="relative w-full pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 bg-white overflow-hidden flex items-center justify-center"
    >
      <motion.div
        style={
          shouldReduceMotion
            ? { opacity: 0.45 }
            : {
                scale: glowScale,
                opacity: glowOpacity,
              }
        }
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] sm:w-[950px] sm:h-[600px] rounded-full pointer-events-none z-0"
      >
        <div
          className="w-full h-full rounded-full anim-ambient-pulse"
          style={{
            background:
              "radial-gradient(circle, rgba(47, 224, 208, 0.22) 0%, rgba(91, 124, 240, 0.14) 45%, rgba(255, 255, 255, 0) 75%)",
          }}
        />
      </motion.div>

      <div className="max-w-[1040px] mx-auto px-6 sm:px-8 relative z-10 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.22] sm:leading-[1.25]">
          {words.map((word, idx) => {
            const start = idx / total;
            const end = (idx + 1) / total;
            return (
              <WordReveal
                key={idx}
                word={word}
                range={[start, end]}
                progress={scrollYProgress}
                reducedMotion={shouldReduceMotion}
              />
            );
          })}
        </h2>

        <motion.p
          style={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: subtitleOpacity,
                  y: subtitleY,
                }
          }
          className="text-sm sm:text-base text-slate-500 font-medium mt-5 sm:mt-6 max-w-lg mx-auto"
        >
          Built for insurers, TPAs, and risk teams that rely on verified field facts—never guesswork.
        </motion.p>
      </div>
    </section>
  );
}
