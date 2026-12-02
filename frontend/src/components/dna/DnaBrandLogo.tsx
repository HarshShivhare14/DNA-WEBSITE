import React from "react";
import { cn } from "@/lib/cn";

export function DnaBrandLogo({
  className,
  showFullTitle = true,
}: {
  className?: string;
  showFullTitle?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      {/* Geometric typographic 'DNA' wordmark matching the sleek futuristic style of the reference logo */}
      <svg
        viewBox="0 0 112 30"
        className="h-[22px] sm:h-[25px] w-auto shrink-0"
        fill="none"
        aria-hidden="true"
      >
        {/* Stylized 'D' — bold geometric rounded loop + cyan vertical accent bar */}
        <path
          d="M4 5.5H16.5C23.5 5.5 28.5 9.6 28.5 15C28.5 20.4 23.5 24.5 16.5 24.5H9.5"
          stroke="#0B1D3A"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="4.5"
          y1="11.5"
          x2="4.5"
          y2="24.5"
          stroke="#2563EB"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx="15.5" cy="15" r="2.3" fill="#2FE0D0" />

        {/* Stylized 'N' — continuous sharp geometric stroke */}
        <path
          d="M39 24.5V6.5C39 5.5 40.3 5.1 40.9 5.9L56.1 24.1C56.7 24.9 58 24.5 58 23.5V5.5"
          stroke="#0B1D3A"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Stylized 'A' — futuristic open apex with orbital accent bar */}
        <path
          d="M68 24.5L78.2 6.2C78.7 5.3 80 5.3 80.5 6.2L90.7 24.5"
          stroke="#0B1D3A"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="73.5"
          y1="18.2"
          x2="85.2"
          y2="18.2"
          stroke="#2563EB"
          strokeWidth="3.1"
          strokeLinecap="round"
        />

        {/* Signature orbital ring accent inspired by reference pill mark */}
        <circle
          cx="101.5"
          cy="15"
          r="6.2"
          stroke="#0B1D3A"
          strokeWidth="3"
        />
        <circle cx="101.5" cy="15" r="2.2" fill="#2FE0D0" />
      </svg>

      {showFullTitle && (
        <span className="font-bold text-[11px] sm:text-[12px] tracking-[0.02em] text-[#0B1D3A] leading-none truncate sm:whitespace-nowrap">
          Professional Investigation Agency
        </span>
      )}
    </span>
  );
}
