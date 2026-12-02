"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/dna/ServiceIcon";
import { cn } from "@/lib/cn";
import type { InvestigationServiceDetail, ServiceCategory } from "@/data/dna/servicesData";

const CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Health & Life",
  "Motor & Field",
  "Verification & Records",
];

export function DnaServicesCatalogClient({
  services,
}: {
  services: InvestigationServiceDetail[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ServiceCategory>("All");

  const visibleServices =
    selectedCategory === "All"
      ? services
      : services.filter((service) => service.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE6F5] pb-5">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-[#0B1D3A] text-white shadow-sm"
                    : "bg-[#F4F8FD] text-[#0B1D3A]/80 border border-[#DCE6F5] hover:bg-[#EEF5FC] hover:text-[#2563EB]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-slate-500">
          Showing <span className="font-bold text-[#0B1D3A]">{visibleServices.length}</span> of{" "}
          {services.length} investigation lines
        </p>
      </div>

      {/* 9-Card Service Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((service, index) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#DCE6F5] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#5B7CF0]/50 hover:shadow-[0_20px_50px_rgba(37,99,235,0.10)]"
          >
            <div className="relative h-52 w-full overflow-hidden bg-[#F4F8FD]">
              <Image
                src={service.imageSrc}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/65 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B1D3A] shadow-2xs">
                  <ServiceIcon iconKey={service.icon} className="h-3.5 w-3.5 text-[#2563EB]" />
                  {service.category}
                </span>
                <span className="rounded-full bg-[#0B1D3A]/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="text-xl font-medium text-[#0B1D3A] group-hover:text-[#2563EB] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {service.tagline}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#F0F4FA] pt-4">
                  {service.verificationPoints.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-slate-600 leading-snug"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B7CF0]" />
                      <span className="line-clamp-1">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E6EEF9] pt-4 text-sm font-semibold text-[#2563EB]">
                <span>View Investigation Scope</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
