import type { Metadata } from 'next';
import { ArrowRight, Building2, Lock } from 'lucide-react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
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
import { industriesWeServe } from '@/data/processIndustriesWhyData';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description:
    'Claim investigation and verification support for insurance companies, insurance intermediaries, Third Party Administrators (TPAs), corporate organisations, and other authorised institutions.',
  alternates: {
    canonical: '/industries',
  },
  openGraph: {
    title: `Industries We Serve | ${publicEnv.agencyName}`,
    description:
      'Authorised verification support for insurers, intermediaries, TPAs, corporations, and legal institutions.',
    url: '/industries',
    type: 'website',
  },
};

export default function IndustriesPage() {
  return (
    <>
      <Section tone="navy-mesh" spacing="default" withGrid className="border-b border-navy-border">
        <GsapAmbientOrbs />
        <Container>
          <GsapHeroAccent className="max-w-3xl space-y-6">
            <div data-gsap-stagger>
              <Badge variant="cyan">
                <Building2 className="h-3.5 w-3.5" />
                <span>Sectors Supported</span>
              </Badge>
            </div>
            <Heading as="h1" variant="display" dark data-gsap-stagger>
              Industries &amp; Authorised Institutions We Serve
            </Heading>
            <Text variant="lead" tone="on-dark-muted" data-gsap-stagger>
              Tailored field verification, institutional corroboration, and documentary review built
              for organisations managing claim integrity and risk exposure.
            </Text>
            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-1">
              <ButtonLink href="/contact" variant="accent" size="lg">
                <span>Discuss Sector Requirements</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline-light" size="lg">
                <span>Explore Services</span>
              </ButtonLink>
            </div>
          </GsapHeroAccent>
        </Container>
      </Section>

      <Section tone="light" spacing="default">
        <Container>
          <SectionHeader
            eyebrow="Authorised Client Sectors"
            title="Verification Capabilities Aligned to Your Operating Model"
            description="We partner strictly with authorised institutions and organisations seeking objective factual clarity across claims and risk files."
          />

          <div className="mt-12">
            <IndustriesShowcaseGrid industries={industriesWeServe} />
          </div>
        </Container>
      </Section>

      <Section tone="navy" spacing="compact" withGrid>
        <Container>
          <Card tone="dark" interactive={false} className="p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <Badge variant="outline-light">
                  <Lock className="h-3.5 w-3.5 text-cyan" />
                  <span>Authorised Engagements Only</span>
                </Badge>
                <Heading as="h2" variant="h2" dark>
                  Need Verification Support for Your Organisation?
                </Heading>
                <Text variant="lead" tone="on-dark-muted">
                  Connect with our investigative leadership to outline your referral workflow and
                  compliance requirements.
                </Text>
              </div>
              <ButtonLink href="/contact" variant="accent" size="lg" className="shrink-0">
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
