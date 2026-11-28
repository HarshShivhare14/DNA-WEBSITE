import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeVariant = 'royal' | 'navy' | 'cyan' | 'light' | 'outline-light';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const badgeStyles: Record<BadgeVariant, string> = {
  royal: 'bg-royal/10 text-royal border border-royal/20',
  navy: 'bg-navy text-white border border-navy-border',
  cyan: 'bg-cyan/12 text-cyan border border-cyan/30',
  light: 'bg-surface text-ink-secondary border border-border-subtle',
  'outline-light': 'bg-white/5 text-slate-100 border border-white/15 backdrop-blur-sm',
};

export function Badge({ children, variant = 'royal', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-heading text-xs font-semibold tracking-wide',
        badgeStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
