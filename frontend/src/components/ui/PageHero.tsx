import type { ReactNode } from 'react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { Badge } from './Badge';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { ButtonLink } from './Button';
import { Container } from './Container';
import { Section } from './Section';
import { Heading, Text } from './Typography';

interface HeroAction {
  label: string;
  href: string;
  variant?: 'accent' | 'primary' | 'outline-light';
}

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  title: string;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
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
  size = 'default',
  children,
}: PageHeroProps) {
  return (
    <Section tone="navy-mesh" spacing="compact" withGrid className="border-b border-navy-border py-14 sm:py-20">
      <GsapAmbientOrbs />
      <Container size={size}>
        <GsapHeroAccent className="max-w-3xl space-y-5">
          <div data-gsap-stagger>
            <Breadcrumb items={breadcrumbs} dark />
          </div>

          <div data-gsap-stagger className="flex flex-wrap items-center gap-3">
            <Badge variant="cyan">
              {eyebrowIcon}
              <span>{eyebrow}</span>
            </Badge>
            {children}
          </div>

          <Heading as="h1" variant="display" dark data-gsap-stagger>
            {title}
          </Heading>

          <Text variant="lead" tone="on-dark-muted" data-gsap-stagger>
            {description}
          </Text>

          {(primaryAction || secondaryAction) && (
            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-2">
              {primaryAction && (
                <ButtonLink
                  href={primaryAction.href}
                  variant={primaryAction.variant ?? 'accent'}
                  size="lg"
                >
                  <span>{primaryAction.label}</span>
                </ButtonLink>
              )}
              {secondaryAction && (
                <ButtonLink
                  href={secondaryAction.href}
                  variant={secondaryAction.variant ?? 'outline-light'}
                  size="lg"
                >
                  <span>{secondaryAction.label}</span>
                </ButtonLink>
              )}
            </div>
          )}
        </GsapHeroAccent>
      </Container>
    </Section>
  );
}
