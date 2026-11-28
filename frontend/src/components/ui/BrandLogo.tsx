import { cn } from '@/lib/cn';

interface BrandLogoProps {
  agencyName: string;
  dark?: boolean;
  className?: string;
}

export function BrandLogo({ agencyName, dark = false, className }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'relative flex h-9 w-9 items-center justify-center rounded-lg border shadow-xs',
          dark
            ? 'border-cyan/35 bg-navy-elevated text-cyan'
            : 'border-royal/20 bg-navy text-white'
        )}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 2.5L19.5 6V12.2C19.5 16.9 16.3 20.6 12 21.8C7.7 20.6 4.5 16.9 4.5 12.2V6L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M9 12.2L11.1 14.3L15.3 9.9"
            stroke="#00C8FF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-sm font-bold tracking-tight sm:text-base',
            dark ? 'text-white' : 'text-navy'
          )}
        >
          {agencyName}
        </span>
        <span
          className={cn(
            'mt-1 text-[10px] font-medium uppercase tracking-[0.18em]',
            dark ? 'text-slate-400' : 'text-ink-muted'
          )}
        >
          Claim Investigation Agency
        </span>
      </span>
    </span>
  );
}
