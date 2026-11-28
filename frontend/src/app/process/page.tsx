import type { Metadata } from 'next';
import { ArrowRight, ClipboardCheck, Lock, ShieldCheck } from 'lucide-react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { ProcessTimeline } from '@/components/sections/process/ProcessTimeline';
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
import { investigationTimelineSteps } from '@/data/processIndustriesWhyData';
import { publicEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Investigation Process',
  description:
    'Explore our nine-stage claim investigation workflow from enquiry intake and authorisation review to lawful evidence collection and objective report delivery.',
  alternates: {
    canonical: '/process',
  },
  openGraph: {
    title: `Investigation Process | ${publicEnv.agencyName}`,
    description:
      'Nine-stage claim verification methodology from intake and authorisation to objective reporting.',
    url: '/process',
    type: 'website',
  },
};

const phases = [
  {
    phase: 'Phase I · Steps 01–03',
    title: 'Intake, Context & Authorisation',
    detail:
      'Every enquiry is reviewed for factual objectives, scope clarity, and valid client authorisation prior to field activity.',
    icon: Lock,
  },
  {
    phase: 'Phase II · Steps 04–06',
    title: 'Planning, Verification & Lawful Evidence',
    detail:
      'Targeted field or documentary verification is executed discreetly with lawful evidence gathering and chain-of-custody logs.',
    icon: ShieldCheck,
  },
  {
    phase: 'Phase III · Steps 07–09',
    title: 'Review, Objective Report & Delivery',
    detail:
      'Findings undergo consistency review and are delivered exclusively to the designated authorised client.',
    icon: ClipboardCheck,
  },
];

export default function ProcessPage() {
  return (
    <>
      <Section tone="navy-mesh" spacing="default" withGrid className="border-b border-navy-border">
        <GsapAmbientOrbs />
        <Container>
          <GsapHeroAccent className="max-w-3xl space-y-6">
            <div data-gsap-stagger>
              <Badge variant="cyan">Investigation Methodology</Badge>
            </div>
            <Heading as="h1" variant="display" dark data-gsap-stagger>
              Structured Nine-Step Verification Process
            </Heading>
            <Text variant="lead" tone="on-dark-muted" data-gsap-stagger>
              From initial enquiry and authorisation review to lawful field verification and
              objective reporting, every assignment follows a disciplined operational sequence.
            </Text>
            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-1">
              <ButtonLink href="/contact" variant="accent" size="lg">
                <span>Submit an Enquiry</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline-light" size="lg">
                <span>Explore Services</span>
              </ButtonLink>
            </div>
          </GsapHeroAccent>
        </Container>
      </Section>

      <Section tone="light" spacing="compact">
        <Container>
          <GsapScrollReveal className="grid gap-6 md:grid-cols-3">
            {phases.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} data-scroll-item>
                  <Card tone="white" className="h-full">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-royal">
                        {item.phase}
                      </span>
                      <IconFrame tone="royal">
                        <Icon className="h-5 w-5" />
                      </IconFrame>
                    </div>
                    <Heading as="h2" variant="h4" className="mt-4">
                      {item.title}
                    </Heading>
                    <Text variant="body" tone="secondary" className="mt-2 text-sm">
                      {item.detail}
                    </Text>
                  </Card>
                </div>
              );
            })}
          </GsapScrollReveal>
        </Container>
      </Section>

      <Section tone="navy" spacing="default" withGrid>
        <Container>
          <SectionHeader
            dark
            align="center"
            eyebrow="Step-by-Step Timeline"
            title="Nine Stages From Enquiry to Authorised Delivery"
            description="Scroll through each operational stage designed to preserve confidentiality, legal compliance, and factual clarity."
          />
          <div className="mt-14">
            <ProcessTimeline steps={investigationTimelineSteps} dark />
          </div>
        </Container>
      </Section>

      <Section tone="white" spacing="compact">
        <Container>
          <Card tone="tinted" interactive={false} className="p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <Heading as="h2" variant="h3">
                  Ready to Initiate a Verification Referral?
                </Heading>
                <Text variant="body" tone="secondary">
                  Share your scope and authorisation details through our confidential intake desk.
                </Text>
              </div>
              <ButtonLink href="/contact" variant="primary" size="lg" className="shrink-0">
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
