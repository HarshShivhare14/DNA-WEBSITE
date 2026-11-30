import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type SectionTone = 'white' | 'light' | 'navy' | 'navy-mesh' | 'pearl-wave';
type SectionSpacing = 'none' | 'compact' | 'default' | 'spacious';

interface SectionProps {
  id?: string;
  children: ReactNode;
  tone?: SectionTone;
  spacing?: SectionSpacing;
  withGrid?: boolean;
  className?: string;
}

const toneClasses: Record<SectionTone, string> = {
  white: 'bg-white text-ink',
  light: 'bg-surface text-ink',
  navy: 'bg-navy text-white',
  'navy-mesh': 'bg-navy-mesh text-white',
  'pearl-wave': 'bg-pearl-wave text-navy',
};

const spacingClasses: Record<SectionSpacing, string> = {
  none: '',
  compact: 'py-12 sm:py-16',
  default: 'py-16 sm:py-24 lg:py-28',
  spacious: 'py-20 sm:py-28 lg:py-36',
};

export function Section({
  id,
  children,
  tone = 'white',
  spacing = 'default',
  withGrid = false,
  className,
}: SectionProps) {
  const isDark = tone === 'navy' || tone === 'navy-mesh';

  return (
    <section
      id={id}
      className={cn(
        'relative overflow-hidden',
        id && 'scroll-mt-28',
        toneClasses[tone],
        spacingClasses[spacing],
        className
      )}
    >
      {withGrid && (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0',
            isDark ? 'bg-corporate-grid' : 'bg-corporate-grid-light'
          )}
        />
      )}
      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
}
