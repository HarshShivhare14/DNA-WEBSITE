"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, ShieldCheck } from "lucide-react";
import {
  RevealHeading,
  RevealDescription,
  RevealEyebrow,
  DIGI_EASE,
} from "@/components/common/RevealAnimation";
import { investigatedCompanies } from "@/data/dna/processIndustriesWhyData";
import { cn } from "@/lib/cn";

const darkBadgeStyles: Record<string, string> = {
  "Health Insurance": "border-[#2FE0D0]/30 bg-[#2FE0D0]/10 text-[#2FE0D0]",
  "General Insurance": "border-[#5B7CF0]/35 bg-[#5B7CF0]/15 text-[#93C5FD]",
  "Life Insurance": "border-indigo-400/35 bg-indigo-500/15 text-indigo-200",
  "TPA / Health Claims": "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
};

const lightBadgeStyles: Record<string, string> = {
  "Health Insurance": "border-[#5B7CF0]/25 bg-[#EAF3FD] text-[#2563EB]",
  "General Insurance": "border-[#0B1D3A]/15 bg-slate-100 text-[#0B1D3A]",
  "Life Insurance": "border-indigo-200 bg-indigo-50 text-indigo-800",
  "TPA / Health Claims": "border-emerald-200 bg-emerald-50 text-emerald-800",
};

export function InsurerPortfolioSection({
  variant = "dark",
  showIndustriesLink = true,
}: {
  variant?: "dark" | "light";
  showIndustriesLink?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const isDark = variant === "dark";

  return (
    <section
      id="insurer-portfolio"
      className={cn(
        "relative w-full py-14 sm:py-20 transition-colors scroll-mt-28",
        isDark ? "bg-[#0B1D3A] text-white" : "bg-white text-[#0B1D3A]"
      )}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/3 w-[560px] h-[260px] rounded-full bg-[#2FE0D0]/10 blur-[110px]" />
          <div className="absolute bottom-0 right-1/4 w-[460px] h-[240px] rounded-full bg-[#5B7CF0]/12 blur-[120px]" />
        </div>
      )}

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl space-y-3">
            <RevealEyebrow>
              <span
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border",
                  isDark
                    ? "bg-white/10 border-white/15 text-[#2FE0D0]"
                    : "bg-[#EAF3FD] border-[#CBDDF5] text-[#2563EB]"
                )}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0]" />
                <span>Active Verification Portfolios</span>
              </span>
            </RevealEyebrow>

            <RevealHeading
              as="h2"
              className={cn(
                "font-editorial-serif font-serif font-bold text-3xl sm:text-4xl lg:text-[2.9rem] tracking-[-0.02em] leading-[1.12]",
                isDark ? "text-white" : "text-[#0B1D3A]"
              )}
            >
              Insurers &amp; TPAs Whose Claims We Investigate
            </RevealHeading>

            <RevealDescription
              className={cn(
                "text-sm sm:text-base leading-relaxed",
                isDark ? "text-slate-300" : "text-[#1D2F4F]/80"
              )}
            >
              Field verification, hospital corroboration, motor inquiries, and life claim
              assessments conducted across major health, general, life insurance carriers, and TPAs.
            </RevealDescription>
          </div>

          {showIndustriesLink && (
            <Link
              href="/industries"
              className={cn(
                "shrink-0 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold transition-all",
                isDark
                  ? "bg-white text-[#0B1D3A] hover:bg-[#2FE0D0]"
                  : "bg-[#0B1D3A] text-white hover:bg-[#1D2F4F]"
              )}
            >
              <span>Explore Industries Supported</span>
              <ArrowRight size={14} />
            </Link>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {investigatedCompanies.map((company, idx) => (
            <motion.div
              key={company.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: DIGI_EASE }}
              className={cn(
                "group flex h-full flex-col justify-between rounded-2xl border p-5 transition-all duration-300",
                isDark
                  ? "border-white/12 bg-white/[0.05] text-white hover:-translate-y-1 hover:border-[#2FE0D0]/45 hover:bg-white/[0.09]"
                  : "border-slate-200 bg-[#F8FBFF] text-[#0B1D3A] hover:-translate-y-1 hover:border-[#5B7CF0]/40 hover:bg-white hover:shadow-lg"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-xl border font-bold text-xs tracking-wider",
                      isDark
                        ? "border-[#2FE0D0]/30 bg-[#2FE0D0]/10 text-[#2FE0D0]"
                        : "border-[#5B7CF0]/25 bg-white text-[#2563EB]"
                    )}
                  >
                    {company.shortCode}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[11px] font-semibold",
                      isDark ? "text-slate-400" : "text-slate-400"
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3
                  className={cn(
                    "mt-4 text-sm font-bold leading-snug",
                    isDark ? "text-white" : "text-[#0B1D3A]"
                  )}
                >
                  {company.name}
                </h3>

                <p
                  className={cn(
                    "mt-2 text-xs leading-relaxed",
                    isDark ? "text-slate-300/85" : "text-[#1D2F4F]/75"
                  )}
                >
                  {company.scopeNote}
                </p>
              </div>

              <div
                className={cn(
                  "mt-4 border-t pt-3",
                  isDark ? "border-white/10" : "border-slate-200/80"
                )}
              >
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                    isDark
                      ? darkBadgeStyles[company.sector] ?? "border-[#2FE0D0]/30 text-[#2FE0D0]"
                      : lightBadgeStyles[company.sector] ?? "border-slate-200 text-[#0B1D3A]"
                  )}
                >
                  <Building2 size={10} />
                  <span>{company.sector}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div
          className={cn(
            "mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border px-6 py-4 text-xs",
            isDark
              ? "border-white/10 bg-white/5 text-slate-300"
              : "border-slate-200 bg-slate-50 text-[#1D2F4F]/80"
          )}
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck
              size={16}
              className={cn("shrink-0", isDark ? "text-[#2FE0D0]" : "text-[#2563EB]")}
            />
            <span>
              All claim verifications execute strictly under authorised referral mandates and
              statutory privacy safeguards.
            </span>
          </div>
          <Link
            href="/contact"
            className={cn(
              "inline-flex shrink-0 items-center gap-1 font-bold transition",
              isDark ? "text-[#2FE0D0] hover:text-white" : "text-[#2563EB] hover:text-[#0B1D3A]"
            )}
          >
            <span>Request Confidential Scoping</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
