import { ArrowRight, Lock } from 'lucide-react';
import { GsapAmbientOrbs } from '@/components/animations/GsapHeroAccent';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { IndustriesShowcaseGrid } from '@/components/sections/industries/IndustriesShowcaseGrid';
import {
  Badge,
  ButtonLink,
  Card,
  Container,
  Heading,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';
import { industriesWeServe } from '@/data/processIndustriesWhyData';

export function AboutIndustriesAndCtaSection() {
  const { cta } = aboutProfileContent;

  return (
    <>
      {/* 10. Industries We Support */}
      <Section id="industries-supported" tone="white" spacing="default">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Industries We Support"
              title="Serving Authorised Organisations Across Key Sectors"
              description="Our verification methodologies adapt to the statutory and operational needs of insurance carriers, intermediaries, TPAs, corporate organisations, and authorised institutions."
            />
            <ButtonLink href="/industries" variant="outline-dark" size="md" className="shrink-0">
              <span>Explore Industries</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-12">
            <IndustriesShowcaseGrid industries={industriesWeServe} showFocusAreas={false} />
          </div>
        </Container>
      </Section>

      {/* 11. Contact CTA */}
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
                      <span>{cta.eyebrow}</span>
                    </Badge>
                    <Heading as="h2" variant="h2" dark>
                      {cta.title}
                    </Heading>
                    <Text variant="lead" tone="on-dark-muted">
                      {cta.description}
                    </Text>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    <ButtonLink href="/contact" variant="accent" size="lg">
                      <span>Contact Us</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </ButtonLink>
                    <ButtonLink href="/services" variant="outline-light" size="lg">
                      <span>View Services</span>
                    </ButtonLink>
                  </div>
                </div>
              </Card>
            </div>
          </GsapScrollReveal>
        </Container>
      </Section>
    </>
  );
}
