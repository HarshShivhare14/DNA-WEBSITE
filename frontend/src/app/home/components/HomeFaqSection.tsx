"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DnaFaqAccordion } from "@/components/dna/DnaFaqAccordion";
import { RevealHeading, RevealDescription } from "@/components/common/RevealAnimation";
import { homepageFaqs } from "@/data/dna/homepageContent";

export default function HomeFaqSection() {
  return (
    <section id="faq" className="w-full py-16 sm:py-20 bg-[#F8FBFF] border-t border-slate-100 scroll-mt-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3FD] border border-[#CBDDF5] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0]" />
              <span>Frequently Asked Questions</span>
            </span>
            <RevealHeading
              as="h2"
              className="font-editorial-serif font-serif text-3xl sm:text-4xl font-bold text-[#0B1D3A] tracking-tight leading-[1.14]"
            >
              Clarity on Scope, Compliance &amp; Reporting
            </RevealHeading>
            <RevealDescription className="text-sm sm:text-base text-[#1D2F4F]/80 leading-relaxed">
              Answers to common operational questions from claims adjusters, TPAs, intermediaries,
              and corporate risk leaders before commissioning an enquiry.
            </RevealDescription>
            <div className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0B1D3A] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#1D2F4F] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0]" />
                <span>Ask Our Assignment Desk</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DnaFaqAccordion items={homepageFaqs} />
          </div>
        </div>
      </div>
    </section>
  );
}
