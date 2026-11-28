import type { Metadata } from 'next';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { ServicesCatalogGrid } from '@/components/sections/services';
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
import { getAllServices } from '@/data/servicesData';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Investigation Services',
  description:
    'Explore our nine specialized insurance claim investigation services: medical claims, hospital verification, motor claims, accident investigation, death claims, field investigation, address, employment, and document verification.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: `Investigation & Verification Services | ${publicEnv.agencyName}`,
    description:
      'Authorized, primary-source claim investigation disciplines for insurers, TPAs, and legal counsel.',
    url: '/services',
    type: 'website',
  },
};

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <>
      <Section tone="navy-mesh" spacing="default" withGrid className="border-b border-navy-border">
        <GsapAmbientOrbs />
        <Container>
          <GsapHeroAccent className="max-w-3xl space-y-6">
            <div data-gsap-stagger>
              <Badge variant="cyan">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Practice Areas</span>
              </Badge>
            </div>
            <Heading as="h1" variant="display" dark data-gsap-stagger>
              Claim Investigation &amp; Verification Services
            </Heading>
            <Text variant="lead" tone="on-dark-muted" data-gsap-stagger>
              Specialized field verification, institutional audits, and documentary corroboration
              conducted strictly under proper authorization and statutory compliance.
            </Text>
            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-1">
              <ButtonLink href="/contact" variant="accent" size="lg">
                <span>Request an Assignment</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/about" variant="outline-light" size="lg">
                <span>Our Standards</span>
              </ButtonLink>
            </div>
          </GsapHeroAccent>
        </Container>
      </Section>

      <Section tone="light" spacing="default">
        <Container>
          <SectionHeader
            eyebrow="Nine Core Disciplines"
            title="Select a Practice Area to View Detailed Scope"
            description="Each service page details investigation purpose, verification boundaries, methodology, reporting format, and confidentiality safeguards."
          />

          <div className="mt-10">
            <ServicesCatalogGrid services={services} />
          </div>
        </Container>
      </Section>

      <Section tone="white" spacing="compact">
        <Container>
          <GsapScrollReveal>
            <div data-scroll-item>
              <Card tone="tinted" interactive={false} className="border-l-4 border-l-royal p-7 sm:p-9">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-3xl space-y-2">
                    <div className="inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-widest text-royal">
                      <Lock className="h-3.5 w-3.5" />
                      <span>Authorization &amp; Privacy Notice</span>
                    </div>
                    <Heading as="h2" variant="h3">
                      Confidential Records Verified Only With Proper Permission
                    </Heading>
                    <Text variant="body" tone="secondary" className="text-sm sm:text-base">
                      Our investigators never claim or attempt unauthorized access to confidential
                      medical, hospital, HR, or personal records. Institutional checks are conducted
                      strictly under valid policy consents, client authorizations, or lawful
                      verification channels.
                    </Text>
                  </div>
                  <ButtonLink href="/contact" variant="primary" size="md" className="shrink-0">
                    <span>Discuss Scope</span>
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </Card>
            </div>
          </GsapScrollReveal>
        </Container>
      </Section>
    </>
  );
}
