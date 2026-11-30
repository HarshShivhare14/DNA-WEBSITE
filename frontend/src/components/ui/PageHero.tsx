import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { HeroWaveBackdrop } from '@/components/animations/HeroWaveBackdrop';
import { cn } from '@/lib/cn';
import { Badge } from './Badge';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { ButtonLink } from './Button';
import { Container } from './Container';
import { Section } from './Section';
import { Heading, Text } from './Typography';

interface HeroAction {
  label: string;
  href: string;
  variant?: 'accent' | 'primary' | 'secondary' | 'outline-light' | 'outline-dark';
}

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  title: string;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  aside?: ReactNode;
  size?: 'narrow' | 'default';
  children?: ReactNode;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  eyebrowIcon,
  title,
  description,
  primaryAction,
  secondaryAction,
  aside,
  size = 'default',
  children,
}: PageHeroProps) {
  return (
    <Section
      tone="pearl-wave"
      spacing="none"
      withGrid
      className="border-b border-slate-200/80 pt-28 pb-14 sm:pt-36 sm:pb-20"
    >
      <HeroWaveBackdrop />
      <Container size={size}>
        <div
          className={cn(
            aside ? 'grid items-center gap-10 lg:grid-cols-12 lg:gap-12' : 'block'
          )}
        >
          <GsapHeroAccent className={cn('space-y-5', aside ? 'lg:col-span-7' : 'max-w-3xl')}>
            <div data-gsap-stagger>
              <Breadcrumb items={breadcrumbs} dark={false} />
            </div>

            <div data-gsap-stagger className="flex flex-wrap items-center gap-3">
              <Badge variant="royal" className="bg-white/85 shadow-2xs backdrop-blur-sm">
                {eyebrowIcon}
                <span>{eyebrow}</span>
              </Badge>
              {children}
            </div>

            <Heading as="h1" variant="display" dark={false} data-gsap-stagger>
              {title}
            </Heading>

            <Text variant="lead" tone="secondary" data-gsap-stagger>
              {description}
            </Text>

            {(primaryAction || secondaryAction) && (
              <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-2">
                {primaryAction && (
                  <ButtonLink
                    href={primaryAction.href}
                    variant="secondary"
                    size="lg"
                    shape="pill"
                    className="bg-navy text-white shadow-[0_14px_30px_-12px_rgba(7,23,43,0.55)] hover:bg-royal"
                  >
                    <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#00C8FF]" />
                    <span>{primaryAction.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </ButtonLink>
                )}
                {secondaryAction && (
                  <ButtonLink
                    href={secondaryAction.href}
                    variant="outline-dark"
                    size="lg"
                    shape="pill"
                    className="bg-white/80 backdrop-blur-sm"
                  >
                    <span>{secondaryAction.label}</span>
                  </ButtonLink>
                )}
              </div>
            )}
          </GsapHeroAccent>

          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
    </Section>
  );
}
