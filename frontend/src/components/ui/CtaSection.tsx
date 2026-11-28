import { ArrowRight, Lock } from 'lucide-react';
import { GsapAmbientOrbs } from '@/components/animations/GsapHeroAccent';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { Badge } from './Badge';
import { ButtonLink } from './Button';
import { Card } from './Card';
import { Container } from './Container';
import { Section } from './Section';
import { Heading, Text } from './Typography';

interface CtaSectionProps {
  badge?: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaSection({
  badge = 'Confidential Intake',
  title,
  description,
  primaryHref = '/contact',
  primaryLabel = 'Contact Us',
  secondaryHref = '/services',
  secondaryLabel = 'Explore Services',
}: CtaSectionProps) {
  return (
    <Section tone="navy-mesh" spacing="compact" withGrid>
      <GsapAmbientOrbs />
      <Container>
        <GsapScrollReveal>
          <div data-scroll-item>
            <Card tone="dark" interactive={false} className="p-8 sm:p-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-3">
                  <Badge variant="cyan">
                    <Lock className="h-3.5 w-3.5" />
                    <span>{badge}</span>
                  </Badge>
                  <Heading as="h2" variant="h2" dark>
                    {title}
                  </Heading>
                  <Text variant="lead" tone="on-dark-muted">
                    {description}
                  </Text>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <ButtonLink href={primaryHref} variant="accent" size="lg">
                    <span>{primaryLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </ButtonLink>
                  <ButtonLink href={secondaryHref} variant="outline-light" size="lg">
                    <span>{secondaryLabel}</span>
                  </ButtonLink>
                </div>
              </div>
            </Card>
          </div>
        </GsapScrollReveal>
      </Container>
    </Section>
  );
}
