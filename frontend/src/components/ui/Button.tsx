import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'outline-dark'
  | 'outline-light'
  | 'ghost';

type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonShape = 'default' | 'pill';

const baseClasses =
  'group inline-flex items-center justify-center gap-2.5 font-heading font-semibold tracking-[-0.01em] transition-all duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:pointer-events-none disabled:opacity-55 cursor-pointer';

const shapeClasses: Record<ButtonShape, string> = {
  default: 'rounded-[var(--radius-control)]',
  pill: 'rounded-full',
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-royal text-white shadow-[var(--shadow-cta)] hover:bg-royal-hover hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-navy text-white hover:bg-navy-elevated hover:-translate-y-0.5 active:translate-y-0',
  accent:
    'bg-cyan text-navy hover:bg-[#33D3FF] hover:-translate-y-0.5 active:translate-y-0 shadow-[0_10px_28px_-10px_rgba(0,200,255,0.6)]',
  'outline-dark':
    'border border-slate-300 bg-white text-navy hover:border-royal hover:text-royal hover:bg-surface',
  'outline-light':
    'border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:border-cyan/70 hover:bg-white/10',
  ghost: 'text-ink-secondary hover:bg-surface hover:text-navy',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs sm:text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-sm sm:text-base',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  shape = 'default',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseClasses, shapeClasses[shape], variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  children: ReactNode;
  className?: string;
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  shape = 'default',
  children,
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(baseClasses, shapeClasses[shape], variantClasses[variant], sizeClasses[size], className)}
    >
      {children}
    </Link>
  );
}
