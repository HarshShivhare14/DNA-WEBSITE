import type { Metadata } from 'next';
import { ArrowRight, ClipboardCheck, Lock, ShieldCheck } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ProcessTimeline } from '@/components/sections/process/ProcessTimeline';
import {
  ButtonLink,
  Card,
  Container,
  CtaSection,
  Eyebrow,
  Heading,
  IconFrame,
  PageHero,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
import { investigationTimelineSteps, processFaqs } from '@/data/processIndustriesWhyData';
import { publicEnv } from '@/lib/env';
import { buildFaqJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Investigation Process',
  description:
    'Explore our nine-stage claim investigation workflow from enquiry receipt and authorisation review to field verification, findings review, and objective report delivery.',
  alternates: {
    canonical: '/investigation-process',
  },
  openGraph: {
    title: `Investigation Process | ${publicEnv.agencyName}`,
    description:
      'Nine-stage claim verification methodology from intake and authorisation to objective reporting.',
    url: '/investigation-process',
    type: 'website',
  },
};

const phases = [
  {
    phase: 'Phase I · Steps 01–03',
    title: 'Enquiry, Understanding & Authorisation',
    detail:
      'Every enquiry is reviewed for factual objectives, scope clarity, and valid client authorisation prior to field activity.',
    icon: Lock,
  },
  {
    phase: 'Phase II · Steps 04–06',
    title: 'Planning, Field Verification & Evidence',
    detail:
      'Targeted field or documentary verification is executed discreetly with lawful evidence gathering and chain-of-custody logs.',
    icon: ShieldCheck,
  },
  {
    phase: 'Phase III · Steps 07–09',
    title: 'Findings Review, Report & Delivery',
    detail:
      'Findings undergo consistency review and are delivered exclusively to the designated authorised client.',
    icon: ClipboardCheck,
  },
];

export default function InvestigationProcessPage() {
  const faqJsonLd = buildFaqJsonLd(processFaqs);

  const processAside = (
    <div className="rounded-2xl border border-white/15 bg-navy-elevated/90 p-6 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-cyan">
          Workflow Summary
        </span>
        <ClipboardCheck className="h-4 w-4 text-cyan" />
      </div>
      <div className="mt-4 space-y-3 text-xs">
        {phases.map((p) => (
          <div key={p.phase} className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
            <p className="font-mono text-[11px] font-semibold text-cyan">{p.phase}</p>
            <p className="mt-0.5 font-heading font-semibold text-white">{p.title}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        breadcrumbs={[{ label: 'Investigation Process' }]}
        eyebrow="Investigation Methodology"
        eyebrowIcon={<ClipboardCheck className="h-3.5 w-3.5" />}
        title="Structured Nine-Step Verification Process"
        description="From enquiry receipt and authorisation review to lawful field verification and objective report delivery, every assignment follows a disciplined operational sequence."
        primaryAction={{ label: 'Submit an Enquiry', href: '/contact', variant: 'accent' }}
        secondaryAction={{ label: 'Explore Services', href: '/services', variant: 'outline-light' }}
        aside={processAside}
      />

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
            eyebrow="Step-by-Step Visual Timeline"
            title="Nine Stages From Enquiry Receipt to Report Delivery"
            description="Scroll through each operational stage designed to preserve confidentiality, legal compliance, and factual clarity."
          />
          <div className="mt-14">
            <ProcessTimeline steps={investigationTimelineSteps} dark />
          </div>
        </Container>
      </Section>

      <Section id="process-faq" tone="white" spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 lg:col-span-5">
              <Eyebrow>Process FAQ</Eyebrow>
              <Heading as="h2" variant="h2">
                Questions About Our Investigation Workflow
              </Heading>
              <Text variant="body" tone="secondary">
                Operational clarity on authorisation checks, lawful field verification, and how
                completed reports are reviewed and delivered.
              </Text>
              <div className="pt-2">
                <ButtonLink href="/contact" variant="primary" size="md">
                  <span>Request Assignment Scoping</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={processFaqs} />
            </div>
          </div>
        </Container>
      </Section>

      <CtaSection
        title="Ready to Initiate a Verification Referral?"
        description="Share your scope and authorisation details through our confidential intake desk."
      />
    </>
  );
}
