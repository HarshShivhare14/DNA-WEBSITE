import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type CardTone = 'white' | 'tinted' | 'dark';
type CardPadding = 'none' | 'compact' | 'default' | 'lg' | 'spacious';

interface CardProps {
  children: ReactNode;
  tone?: CardTone;
  padding?: CardPadding;
  interactive?: boolean;
  className?: string;
}

const cardToneStyles: Record<CardTone, string> = {
  white: 'bg-white border border-border-subtle text-ink',
  tinted: 'bg-surface border border-border-subtle text-ink',
  dark: 'bg-navy-elevated/90 border border-white/10 text-white backdrop-blur-md',
};

const cardPaddingStyles: Record<CardPadding, string> = {
  none: 'p-0',
  compact: 'p-5',
  default: 'p-6 sm:p-7',
  lg: 'p-6 sm:p-8',
  spacious: 'p-8 sm:p-12',
};

export function Card({
  children,
  tone = 'white',
  padding = 'default',
  interactive = true,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-card)]',
        cardPaddingStyles[padding],
        cardToneStyles[tone],
        interactive &&
          (tone === 'dark'
            ? 'transition-all duration-300 ease-out hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_20px_40px_-20px_rgba(0,200,255,0.22)]'
            : 'card-elevated hover:border-royal/35'),
        className
      )}
    >
      {children}
    </div>
  );
}

interface IconFrameProps {
  children: ReactNode;
  tone?: 'royal' | 'cyan' | 'navy';
  className?: string;
}

const iconFrameTones = {
  royal: 'bg-royal/10 text-royal border border-royal/15',
  cyan: 'bg-cyan/12 text-cyan border border-cyan/25',
  navy: 'bg-navy text-white border border-navy-border',
};

export function IconFrame({ children, tone = 'royal', className }: IconFrameProps) {
  return (
    <div
      className={cn(
        'inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-200',
        iconFrameTones[tone],
        className
      )}
    >
      {children}
    </div>
  );
}

interface StatCardProps {
  value: string;
  label: string;
  detail?: string;
  dark?: boolean;
}

export function StatCard({ value, label, detail, dark = false }: StatCardProps) {
  return (
    <Card tone={dark ? 'dark' : 'white'} className="flex flex-col justify-between">
      <div>
        <p
          className={cn(
            'font-heading text-3xl font-extrabold tracking-tight sm:text-4xl',
            dark ? 'text-white' : 'text-navy'
          )}
        >
          {value}
        </p>
        <p
          className={cn(
            'mt-2 font-heading text-sm font-semibold',
            dark ? 'text-cyan' : 'text-royal'
          )}
        >
          {label}
        </p>
      </div>
      {detail && (
        <p className={cn('mt-3 text-xs leading-relaxed', dark ? 'text-slate-300' : 'text-ink-muted')}>
          {detail}
        </p>
      )}
    </Card>
  );
}
