import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { typographyScale } from '@/lib/design-tokens';

interface EyebrowProps {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}

export function Eyebrow({ children, dark = false, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        typographyScale.eyebrow,
        'inline-flex items-center gap-2.5',
        dark ? 'text-cyan' : 'text-royal',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn('h-1.5 w-1.5 rounded-full', dark ? 'bg-cyan' : 'bg-royal')}
      />
      {children}
    </span>
  );
}

type HeadingVariant = 'display' | 'h1' | 'h2' | 'h3' | 'h4';

interface HeadingProps {
  as?: ElementType;
  variant?: HeadingVariant;
  dark?: boolean;
  children: ReactNode;
  className?: string;
}

export function Heading({
  as: Component = 'h2',
  variant = 'h2',
  dark = false,
  children,
  className,
}: HeadingProps) {
  return (
    <Component
      className={cn(typographyScale[variant], dark ? 'text-white' : 'text-navy', className)}
    >
      {children}
    </Component>
  );
}

type TextVariant = 'lead' | 'body' | 'caption';

interface TextProps {
  as?: ElementType;
  variant?: TextVariant;
  tone?: 'primary' | 'secondary' | 'muted' | 'on-dark' | 'on-dark-muted';
  children: ReactNode;
  className?: string;
}

const textToneClasses = {
  primary: 'text-ink',
  secondary: 'text-ink-secondary',
  muted: 'text-ink-muted',
  'on-dark': 'text-slate-100',
  'on-dark-muted': 'text-slate-300/90',
};

export function Text({
  as: Component = 'p',
  variant = 'body',
  tone = 'secondary',
  children,
  className,
}: TextProps) {
  return (
    <Component className={cn(typographyScale[variant], textToneClasses[tone], className)}>
      {children}
    </Component>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-3xl space-y-4',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <Eyebrow dark={dark} className={align === 'center' ? 'justify-center' : undefined}>
        {eyebrow}
      </Eyebrow>
      <Heading as="h2" variant="h2" dark={dark}>
        {title}
      </Heading>
      {description && (
        <Text variant="lead" tone={dark ? 'on-dark-muted' : 'secondary'}>
          {description}
        </Text>
      )}
    </div>
  );
}
