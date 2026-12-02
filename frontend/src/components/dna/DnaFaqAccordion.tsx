"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@/data/dna/homepageContent";
import { cn } from "@/lib/cn";

export function DnaFaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const accordionId = useId();

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${accordionId}-panel-${idx}`;
        const buttonId = `${accordionId}-button-${idx}`;

        return (
          <div
            key={item.question}
            className={cn(
              "overflow-hidden rounded-2xl border bg-white transition-all duration-200",
              isOpen
                ? "border-[#5B7CF0]/45 shadow-[0_12px_30px_rgba(11,29,58,0.08)]"
                : "border-slate-200/90"
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold text-[#0B1D3A] transition hover:bg-slate-50/80 sm:text-lg cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={18}
                  className={cn(
                    "shrink-0 text-[#5B7CF0] transition-transform duration-300",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-[#1D2F4F]/80 sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
