import { ArrowRight, Check } from 'lucide-react';
import { MotionReveal } from '@/components/animations/MotionReveal';
import {
  Badge,
  ButtonLink,
  Card,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from '@/components/ui';
import { fallbackServices } from '@/data/agencyContent';

export default function ServicesPage() {
  return (
    <>
      <Section tone="navy-mesh" spacing="compact" withGrid>
        <Container>
          <div className="max-w-3xl space-y-4">
            <Eyebrow dark>Practice Areas</Eyebrow>
            <Heading as="h1" variant="h1" dark>
              Investigation &amp; Verification Services
            </Heading>
            <Text variant="lead" tone="on-dark-muted">
              Structured, compliant investigative support tailored for SIU teams, claims adjusters,
              and litigation counsel.
            </Text>
          </div>
        </Container>
      </Section>

      <Section tone="light" spacing="default">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {fallbackServices.map((service, index) => (
              <MotionReveal key={service.id} delay={index * 0.06}>
                <Card tone="white" className="flex h-full flex-col justify-between">
                  <div>
                    <Badge variant="royal">{service.category}</Badge>
                    <Heading as="h2" variant="h3" className="mt-4">
                      {service.title}
                    </Heading>
                    <Text variant="body" tone="secondary" className="mt-2.5">
                      {service.summary}
                    </Text>
                  </div>
                  <ul className="mt-6 space-y-2.5 border-t border-border-subtle pt-5 text-sm text-ink-secondary">
                    {service.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-royal" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <ButtonLink href="/contact" variant="primary" size="lg">
              <span>Scope an Investigation</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
