import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Landmark,
  Lock,
  Shield,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ServicesCatalogGrid } from '@/components/sections/services';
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
import { aboutProfileContent } from '@/data/aboutContent';
import { industriesWeServe } from '@/data/processIndustriesWhyData';
import {
  getAllServices,
  howServicesWorkSteps,
  servicesOverviewFaqs,
} from '@/data/servicesData';
import { publicEnv } from '@/lib/env';
import { buildFaqJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Investigation Services',
  description:
    'Overview of our nine claim investigation and verification services: medical claims, hospital verification, motor claims, accident investigation, death claims, field, address, employment, and document verification.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: `Investigation & Verification Services | ${publicEnv.agencyName}`,
    description:
      'Authorised, primary-source claim investigation disciplines for insurers, TPAs, and authorised institutions.',
    url: '/services',
    type: 'website',
  },
};

const sectorIcons = [Building2, Shield, Users, BriefcaseBusiness, Landmark];

export default function ServicesPage() {
  const services = getAllServices();
  const { approach } = aboutProfileContent;
  const faqJsonLd = buildFaqJsonLd(servicesOverviewFaqs);

  const servicesAside = (
    <div className="rounded-2xl border border-white/15 bg-navy-elevated/90 p-6 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-cyan">
          Practice Architecture
        </span>
        <ShieldCheck className="h-4 w-4 text-cyan" />
      </div>
      <div className="mt-4 space-y-3 text-xs">
        {[
          { group: 'Health & Life Claims', detail: 'Medical, Hospital & Death Claim Verification' },
          { group: 'Motor & Field Lines', detail: 'Motor, Accident Spot & General Field Inquiries' },
          { group: 'Verification & Records', detail: 'Address, Employment & Document Checks' },
        ].map((item) => (
          <div key={item.group} className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
            <p className="font-heading font-semibold text-white">{item.group}</p>
            <p className="mt-0.5 text-slate-300">{item.detail}</p>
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

      {/* 1. Services Hero */}
      <PageHero
        breadcrumbs={[{ label: 'Services' }]}
        eyebrow="Practice Areas"
        eyebrowIcon={<ShieldCheck className="h-3.5 w-3.5" />}
        title="Claim Investigation & Verification Services"
        description="Nine specialized verification disciplines built for insurers, intermediaries, Third Party Administrators, corporate organisations, and authorised institutions."
        primaryAction={{ label: 'Request an Assignment', href: '/contact', variant: 'accent' }}
        secondaryAction={{
          label: 'Investigation Process',
          href: '/investigation-process',
          variant: 'outline-light',
        }}
        aside={servicesAside}
      />

      {/* 2. Nine Premium Service Cards (Overview + Learn More Links) */}
      <Section tone="light" spacing="default">
        <Container>
          <SectionHeader
            eyebrow="Nine Core Disciplines"
            title="Select Any Service to Inspect Its Dedicated Scope"
            description="Each overview card introduces a focused verification discipline and links directly to its dedicated page detailing methodology, verification points, and reporting."
          />

          <div className="mt-10">
            <ServicesCatalogGrid services={services} />
          </div>
        </Container>
      </Section>

      {/* 3. Our Investigation Approach */}
      <Section id="investigation-approach" tone="white" spacing="default">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-5">
              <Eyebrow>Our Investigation Approach</Eyebrow>
              <Heading as="h2" variant="h2">
                {approach.title}
              </Heading>
              <Text variant="lead" tone="secondary">
                {approach.lead}
              </Text>
              <div className="rounded-xl border border-royal/20 bg-surface p-4 text-xs leading-relaxed text-ink-secondary">
                <div className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                  <span>
                    Confidential medical, hospital, employment, and personal records are verified
                    strictly with proper client or claimant authorisation.
                  </span>
                </div>
              </div>
            </div>

            <GsapScrollReveal className="grid gap-4 lg:col-span-7">
              {approach.steps.map((step, idx) => (
                <div key={step.title} data-scroll-item>
                  <Card tone="tinted" padding="compact" className="bg-surface/85 sm:p-6">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-royal/10 font-mono text-xs font-bold text-royal">
                        0{idx + 1}
                      </span>
                      <div>
                        <Heading as="h3" variant="h4">
                          {step.title}
                        </Heading>
                        <Text variant="body" tone="secondary" className="mt-1.5 text-sm">
                          {step.description}
                        </Text>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </GsapScrollReveal>
          </div>
        </Container>
      </Section>

      {/* 4. How Our Services Work */}
      <Section id="how-services-work" tone="navy" spacing="default" withGrid>
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              dark
              eyebrow="How Our Services Work"
              title="From Authorised Referral to Objective Report Delivery"
              description="A transparent four-stage workflow governing every investigation service we deliver."
            />
            <ButtonLink
              href="/investigation-process"
              variant="outline-light"
              size="md"
              className="shrink-0"
            >
              <span>Explore 9-Step Timeline</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <GsapScrollReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howServicesWorkSteps.map((item) => (
              <div key={item.step} data-scroll-item>
                <Card tone="dark" className="flex h-full flex-col justify-between">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan/35 bg-cyan/10 font-mono text-sm font-bold text-cyan">
                      {item.step}
                    </span>
                    <Heading as="h3" variant="h4" dark className="mt-5">
                      {item.title}
                    </Heading>
                    <Text variant="body" tone="on-dark-muted" className="mt-2 text-sm">
                      {item.description}
                    </Text>
                  </div>
                  <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan/40 to-transparent" />
                </Card>
              </div>
            ))}
          </GsapScrollReveal>
        </Container>
      </Section>

      {/* 5. Industries Served */}
      <Section id="industries-served" tone="light" spacing="default">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Industries Served"
              title="Authorised Institutions & Risk Teams We Support"
              description="Our services are structured for insurers, intermediaries, TPAs, corporate organisations, and authorised institutions."
            />
            <ButtonLink href="/industries" variant="outline-dark" size="md" className="shrink-0">
              <span>Explore Sector Requirements</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {industriesWeServe.map((sector, idx) => {
              const Icon = sectorIcons[idx % sectorIcons.length] ?? Building2;
              return (
                <MotionHoverCard
                  key={sector.id}
                  delay={idx * 0.05}
                  className={idx === industriesWeServe.length - 1 ? 'sm:col-span-2 lg:col-span-1' : undefined}
                >
                  <Link href="/industries" className="group block h-full">
                    <Card tone="white" padding="compact" className="flex h-full flex-col justify-between">
                      <div>
                        <IconFrame tone="royal" className="h-10 w-10">
                          <Icon className="h-4 w-4" />
                        </IconFrame>
                        <Heading
                          as="h3"
                          variant="h4"
                          className="mt-4 text-base transition-colors group-hover:text-royal"
                        >
                          {sector.title}
                        </Heading>
                        <Text variant="caption" tone="muted" className="mt-1.5">
                          {sector.subtitle}
                        </Text>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 font-heading text-xs font-semibold text-royal">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Authorised Mandate</span>
                      </span>
                    </Card>
                  </Link>
                </MotionHoverCard>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 6. FAQ */}
      <Section id="services-faq" tone="white" spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 lg:col-span-5">
              <Eyebrow>Services FAQ</Eyebrow>
              <Heading as="h2" variant="h2">
                Common Questions About Commissioning Services
              </Heading>
              <Text variant="body" tone="secondary">
                Answers on combining verification disciplines, record authorisation rules, and
                neutral evidentiary reporting.
              </Text>
              <div className="pt-2">
                <ButtonLink href="/contact" variant="primary" size="md">
                  <span>Request an Enquiry</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={servicesOverviewFaqs} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 7. Contact CTA */}
      <CtaSection
        title="Ready to Scope a Claim Investigation?"
        description="Share your jurisdictional requirements and verification objectives with our intake desk."
      />
    </>
  );
}
