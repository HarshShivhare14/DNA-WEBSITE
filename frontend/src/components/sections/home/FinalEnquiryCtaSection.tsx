import { ArrowRight, Lock } from 'lucide-react';
import { GsapAmbientOrbs } from '@/components/animations/GsapHeroAccent';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { Badge, ButtonLink, Card, Container, Heading, Section, Text } from '@/components/ui';

export function FinalEnquiryCtaSection() {
  return (
    <Section tone="navy-mesh" spacing="compact" withGrid>
      <GsapAmbientOrbs />
      <Container>
        <GsapScrollReveal>
          <div data-scroll-item>
            <Card tone="dark" padding="spacious" interactive={false} className="lg:p-14">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-4">
                  <Badge variant="cyan">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Confidential Assignment Intake</span>
                  </Badge>
                  <Heading as="h2" variant="h2" dark>
                    Ready to Verify a High-Value or Complex Claim?
                  </Heading>
                  <Text variant="lead" tone="on-dark-muted">
                    Share your jurisdictional requirements and verification goals with our
                    investigative leadership for prompt, confidential assignment scoping.
                  </Text>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <ButtonLink href="/contact" variant="accent" size="lg">
                    <span>Contact Us</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </ButtonLink>
                  <ButtonLink href="/services" variant="outline-light" size="lg">
                    <span>Explore Services</span>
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
