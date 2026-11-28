import type { Metadata } from 'next';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { WhyChooseUsGrid } from '@/components/sections/why-choose-us/WhyChooseUsGrid';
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
import { whyChooseUsPillars } from '@/data/processIndustriesWhyData';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Why Choose Us',
  description:
    'Discover why insurers, TPAs, and authorised organisations trust our professional approach, confidential handling, structured process, objective reporting, attention to detail, and responsible verification practices.',
  alternates: {
    canonical: '/why-choose-us',
  },
  openGraph: {
    title: `Why Choose Us | ${publicEnv.agencyName}`,
    description:
      'Professional approach, confidential handling, structured process, and objective reporting across every claim file.',
    url: '/why-choose-us',
    type: 'website',
  },
};

export default function WhyChooseUsPage() {
  return (
    <>
      <Section tone="navy-mesh" spacing="default" withGrid className="border-b border-navy-border">
        <GsapAmbientOrbs />
        <Container>
          <GsapHeroAccent className="max-w-3xl space-y-6">
            <div data-gsap-stagger>
              <Badge variant="cyan">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Agency Commitments</span>
              </Badge>
            </div>
            <Heading as="h1" variant="display" dark data-gsap-stagger>
              Why Organisations Rely on Our Verification Practice
            </Heading>
            <Text variant="lead" tone="on-dark-muted" data-gsap-stagger>
              Credible claim verification rests on ethical conduct, structured execution, and
              unbiased reporting—never shortcuts or unsupported assertions.
            </Text>
            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-1">
              <ButtonLink href="/contact" variant="accent" size="lg">
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/process" variant="outline-light" size="lg">
                <span>View Investigation Process</span>
              </ButtonLink>
            </div>
          </GsapHeroAccent>
        </Container>
      </Section>

      <Section tone="white" spacing="default">
        <Container>
          <SectionHeader
            eyebrow="Six Core Pillars"
            title="Disciplined Standards Across Every Assignment"
            description="Every referral is guided by consistent operational safeguards from initial intake through final report delivery."
          />

          <div className="mt-12">
            <WhyChooseUsGrid pillars={whyChooseUsPillars} />
          </div>
        </Container>
      </Section>

      <Section tone="navy" spacing="compact" withGrid>
        <Container>
          <Card tone="dark" interactive={false} className="p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <Badge variant="outline-light">Responsible Stewardship</Badge>
                <Heading as="h2" variant="h2" dark>
                  Discuss a Claim Verification Mandate With Our Team
                </Heading>
                <Text variant="lead" tone="on-dark-muted">
                  Share your verification scope through our confidential enquiry desk for prompt,
                  structured scoping.
                </Text>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <ButtonLink href="/contact" variant="accent" size="lg">
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/services" variant="outline-light" size="lg">
                  <span>Explore Services</span>
                </ButtonLink>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
