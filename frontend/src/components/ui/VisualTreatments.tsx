import type { ReactNode } from 'react';
import { ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/cn';

export function AmbientGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-royal/20 blur-[110px]" />
      <div className="absolute right-10 top-16 h-72 w-72 rounded-full bg-cyan/12 blur-[100px]" />
    </div>
  );
}

interface MediaFrameProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Framed visual container for agency case imagery, evidentiary briefs, or field-operations highlights.
 */
export function MediaFrame({
  title,
  subtitle,
  badgeText = 'Verified Field Protocol',
  children,
  className,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-white/15 bg-navy-elevated/95 p-6 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)]',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-corporate-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent"
      />

      <div className="relative z-10 space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{badgeText}</span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
            Documented Chain of Custody
          </span>
        </div>

        <div>
          <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>
          {subtitle && <p className="mt-1 text-sm text-slate-300">{subtitle}</p>}
        </div>

        {children}
      </div>
    </div>
  );
}

export function SectionDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'h-px w-full bg-gradient-to-r from-transparent to-transparent',
        dark ? 'via-white/15' : 'via-border-subtle'
      )}
    />
  );
}
