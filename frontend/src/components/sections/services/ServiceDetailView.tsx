import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { HeroWaveBackdrop } from '@/components/animations/HeroWaveBackdrop';
import { MotionHoverCard, MotionReveal } from '@/components/animations/MotionReveal';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import {
  Badge,
  Breadcrumb,
  ButtonLink,
  Card,
  Container,
  CtaSection,
  Eyebrow,
  Heading,
  IconFrame,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
import type { InvestigationServiceDetail } from '@/data/servicesData';
import { ServiceIcon } from './ServiceIcon';

interface ServiceDetailViewProps {
  service: InvestigationServiceDetail;
  relatedServices: InvestigationServiceDetail[];
}

export function ServiceDetailView({ service, relatedServices }: ServiceDetailViewProps) {
  return (
    <>
      {/* 1. Unique Service Hero with Breadcrumb & Unique Image */}
      <Section
        tone="pearl-wave"
        spacing="none"
        withGrid
        className="border-b border-slate-200/80 pt-28 pb-14 sm:pt-36 sm:pb-20"
      >
        <HeroWaveBackdrop />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <GsapHeroAccent className="space-y-6 lg:col-span-7">
              <div data-gsap-stagger>
                <Breadcrumb
                  items={[
                    { label: 'Services', href: '/services' },
                    { label: service.title },
                  ]}
                  dark={false}
                />
              </div>

              <div data-gsap-stagger className="flex flex-wrap items-center gap-3">
                <Badge variant="royal" className="bg-white/85 shadow-2xs backdrop-blur-sm">
                  <ServiceIcon iconKey={service.icon} className="h-3.5 w-3.5" />
                  <span>{service.category}</span>
                </Badge>
                <Badge variant="light" className="bg-white/80 backdrop-blur-sm">
                  <Lock className="h-3.5 w-3.5 text-royal" />
                  <span>Authorised &amp; Confidential Protocol</span>
                </Badge>
              </div>

              <Heading as="h1" variant="display" dark={false} data-gsap-stagger>
                {service.heroHeading}
              </Heading>

              <Text variant="lead" tone="secondary" data-gsap-stagger>
                {service.tagline}
              </Text>

              <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-2">
                <ButtonLink
                  href="/contact"
                  variant="secondary"
                  size="lg"
                  shape="pill"
                  className="bg-navy text-white shadow-[0_14px_30px_-12px_rgba(7,23,43,0.55)] hover:bg-royal"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#00C8FF]" />
                  <span>Request This Service</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ButtonLink>
                <ButtonLink
                  href="/services"
                  variant="outline-dark"
                  size="lg"
                  shape="pill"
                  className="bg-white/80 backdrop-blur-sm"
                >
                  <span>All 9 Services</span>
                </ButtonLink>
              </div>
            </GsapHeroAccent>

            <MotionReveal delay={0.12} className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white bg-white/85 p-3 shadow-[0_28px_60px_-22px_rgba(21,94,239,0.22)] backdrop-blur-md">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-royal/60 to-transparent"
                />
                <div className="relative overflow-hidden rounded-xl">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    width={1280}
                    height={720}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-auto w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/15 to-transparent"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-navy/85 px-3 py-2 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:gap-3 sm:px-4 sm:py-2.5">
                    <span className="truncate font-heading text-xs font-semibold text-white">
                      {service.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-cyan sm:text-[11px]">
                      {service.category}
                    </span>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </Section>

      {/* 2. Detailed Service Introduction & Purpose */}
      <Section tone="white" spacing="default">
        <Container>
          <GsapScrollReveal className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div data-scroll-item className="space-y-5 lg:col-span-6">
              <Eyebrow>Detailed Service Introduction</Eyebrow>
              <Heading as="h2" variant="h2">
                Primary-Source Verification for {service.shortTitle}
              </Heading>
              <Text variant="lead" tone="secondary">
                {service.introduction}
              </Text>

              <div className="rounded-xl border border-royal/20 bg-surface p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
                  <div>
                    <p className="font-heading text-sm font-semibold text-navy">
                      Authorisation &amp; Confidentiality Stewardship
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {service.authorizationNotice}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div data-scroll-item className="lg:col-span-6">
              <Card tone="tinted" padding="lg" interactive={false} className="h-full bg-surface/85">
                <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-4">
                  <Eyebrow>Purpose &amp; Domain Focus</Eyebrow>
                  <IconFrame tone="royal">
                    <ClipboardCheck className="h-5 w-5" />
                  </IconFrame>
                </div>

                <ul className="mt-6 space-y-4">
                  {service.purpose.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start gap-3 text-sm text-ink-secondary sm:text-base"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-royal" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-border-subtle bg-white p-5">
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-royal">
                    {service.domainSpotlight.eyebrow}
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-navy">
                    {service.domainSpotlight.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {service.domainSpotlight.description}
                  </p>
                </div>
              </Card>
            </div>
          </GsapScrollReveal>
        </Container>
      </Section>

      {/* 3. Scope of Investigation & 4. Verification Points */}
      <Section tone="light" spacing="default" withGrid>
        <Container>
          <GsapScrollReveal className="grid gap-8 lg:grid-cols-12">
            <div data-scroll-item className="lg:col-span-5">
              <Card tone="white" interactive={false} className="h-full">
                <Eyebrow>Scope of Investigation</Eyebrow>
                <Heading as="h2" variant="h3" className="mt-3">
                  Operational Boundaries &amp; Mandate
                </Heading>
                <ul className="mt-6 space-y-4 border-t border-border-subtle pt-5">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div data-scroll-item className="lg:col-span-7">
              <Card tone="white" interactive={false} className="h-full border-t-4 border-t-royal">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <Eyebrow>Verification Points</Eyebrow>
                    <Heading as="h2" variant="h3" className="mt-2">
                      Key Elements Verified During Assignment
                    </Heading>
                  </div>
                  <IconFrame tone="royal">
                    <ServiceIcon iconKey={service.icon} />
                  </IconFrame>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.verificationPoints.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface/70 px-4 py-3 text-sm font-medium text-navy"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </GsapScrollReveal>
        </Container>
      </Section>

      {/* 5. Investigation Methodology */}
      <Section tone="navy" spacing="default" withGrid>
        <Container>
          <SectionHeader
            dark
            eyebrow="Investigation Methodology"
            title="Step-by-Step Verification Execution"
            description="Every stage follows documented protocols designed for clarity, lawful conduct, and evidentiary reliability."
          />

          <GsapScrollReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.methodology.map((stage) => (
              <div key={stage.step} data-scroll-item>
                <Card tone="dark" className="flex h-full flex-col justify-between">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan/35 bg-cyan/10 font-mono text-sm font-bold text-cyan">
                      {stage.step}
                    </span>
                    <Heading as="h3" variant="h4" dark className="mt-5">
                      {stage.title}
                    </Heading>
                    <Text variant="body" tone="on-dark-muted" className="mt-2.5 text-sm">
                      {stage.description}
                    </Text>
                  </div>
                  <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan/40 to-transparent" />
                </Card>
              </div>
            ))}
          </GsapScrollReveal>
        </Container>
      </Section>

      {/* 6. Relevant Information & Documentation + 7. Reporting Approach */}
      <Section tone="white" spacing="default">
        <Container>
          <GsapScrollReveal className="grid gap-10 lg:grid-cols-12">
            <div data-scroll-item className="lg:col-span-5">
              <Card tone="tinted" interactive={false} className="h-full bg-surface/85">
                <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-4">
                  <div>
                    <Eyebrow>Relevant Documentation</Eyebrow>
                    <Heading as="h2" variant="h3" className="mt-2">
                      Information &amp; Records Reviewed
                    </Heading>
                  </div>
                  <IconFrame tone="royal">
                    <FileSpreadsheet className="h-5 w-5" />
                  </IconFrame>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {service.relevantDocuments.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div data-scroll-item className="space-y-6 lg:col-span-7">
              <SectionHeader
                eyebrow="Reporting Approach"
                title="Objective, Source-Attributed Reporting"
                description="Findings are compiled neutrally without speculative conclusions, separating primary verified records from unresolved questions."
              />

              <div className="grid gap-5 sm:grid-cols-3">
                {service.reportingProcess.map((item) => (
                  <MotionHoverCard key={item.title}>
                    <Card tone="white" padding="compact" className="h-full">
                      <IconFrame tone="navy" className="h-10 w-10">
                        <FileText className="h-4 w-4 text-cyan" />
                      </IconFrame>
                      <Heading as="h3" variant="h4" className="mt-4 text-base">
                        {item.title}
                      </Heading>
                      <Text variant="body" tone="secondary" className="mt-2 text-xs sm:text-sm">
                        {item.detail}
                      </Text>
                    </Card>
                  </MotionHoverCard>
                ))}
              </div>
            </div>
          </GsapScrollReveal>
        </Container>
      </Section>

      {/* 8. Related Services */}
      <Section tone="light" spacing="default">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Related Services"
              title="Complementary Verification Capabilities"
              description="Combined field and documentary checks frequently commissioned alongside this discipline."
            />
            <ButtonLink href="/services" variant="outline-dark" size="sm" className="shrink-0">
              <span>All 9 Services</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((related, idx) => (
              <MotionHoverCard key={related.slug} delay={idx * 0.05}>
                <Link href={`/services/${related.slug}`} className="group block h-full">
                  <Card tone="white" className="flex h-full flex-col justify-between">
                    <div>
                      <IconFrame tone="royal">
                        <ServiceIcon iconKey={related.icon} />
                      </IconFrame>
                      <Heading
                        as="h3"
                        variant="h4"
                        className="mt-4 transition-colors group-hover:text-royal"
                      >
                        {related.title}
                      </Heading>
                      <Text variant="caption" tone="secondary" className="mt-2">
                        {related.tagline}
                      </Text>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-royal">
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Card>
                </Link>
              </MotionHoverCard>
            ))}
          </div>
        </Container>
      </Section>

      {/* 9. Service-Specific FAQ */}
      <Section tone="white" spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 lg:col-span-5">
              <Eyebrow>Service FAQ</Eyebrow>
              <Heading as="h2" variant="h2">
                Questions About {service.title}
              </Heading>
              <Text variant="body" tone="secondary">
                Practical guidance on authorisation scope, primary-source checks, and objective
                reporting boundaries for {service.shortTitle.toLowerCase()}.
              </Text>
              <div className="pt-2">
                <ButtonLink href="/contact" variant="primary" size="md">
                  <span>Ask Our Intake Desk</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={service.faqs} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Contact CTA */}
      <CtaSection
        title={`Need Support With ${service.title}?`}
        description="Share your jurisdiction, authorisation scope, and verification objectives with our investigative desk."
      />
    </>
  );
}
