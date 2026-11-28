import {
  ArrowRight,
  BriefcaseBusiness,
  Building,
  Gavel,
  Landmark,
  Lock,
  Shield,
  Users,
} from 'lucide-react';
import { GsapAmbientOrbs } from '@/components/animations/GsapHeroAccent';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import {
  Badge,
  ButtonLink,
  Card,
  Container,
  Heading,
  IconFrame,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';
import { industriesServed } from '@/data/homepageContent';

const industryIcons = [Building, Shield, Users, Landmark, BriefcaseBusiness, Gavel];

export function AboutIndustriesAndCtaSection() {
  const { cta } = aboutProfileContent;

  return (
    <>
      {/* 10. Industries We Support */}
      <Section id="industries-supported" tone="white" spacing="default">
        <Container>
          <SectionHeader
            eyebrow="Industries We Support"
            title="Serving Risk & Claims Organizations Across Key Sectors"
            description="Our verification methodologies adapt to the statutory and operational needs of insurance carriers, administrators, and legal teams."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industriesServed.map((industry, idx) => {
              const Icon = industryIcons[idx % industryIcons.length] ?? Building;
              return (
                <MotionHoverCard key={industry.title} delay={idx * 0.05}>
                  <Card tone="tinted" className="h-full bg-surface/85">
                    <IconFrame tone="royal">
                      <Icon className="h-5 w-5" />
                    </IconFrame>
                    <Heading as="h3" variant="h4" className="mt-4">
                      {industry.title}
                    </Heading>
                    <Text variant="body" tone="secondary" className="mt-2 text-sm">
                      {industry.description}
                    </Text>
                  </Card>
                </MotionHoverCard>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 11. Contact CTA */}
      <Section tone="navy-mesh" spacing="compact" withGrid>
        <GsapAmbientOrbs />
        <Container>
          <GsapScrollReveal>
            <div data-scroll-item>
              <Card tone="dark" interactive={false} className="p-8 sm:p-12 lg:p-14">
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
