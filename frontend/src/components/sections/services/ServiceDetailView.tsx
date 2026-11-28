import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import {
  Badge,
  ButtonLink,
  Card,
  Container,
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
      {/* 1. Premium Service Hero */}
      <Section tone="navy-mesh" spacing="default" withGrid className="border-b border-navy-border">
        <GsapAmbientOrbs />
        <Container>
          <GsapHeroAccent className="space-y-6">
            <div data-gsap-stagger>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition hover:text-cyan"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Investigation Services</span>
              </Link>
            </div>

            <div data-gsap-stagger className="flex flex-wrap items-center gap-3">
              <Badge variant="cyan">
                <ServiceIcon iconKey={service.icon} className="h-3.5 w-3.5" />
                <span>{service.category}</span>
              </Badge>
              <Badge variant="outline-light">
                <Lock className="h-3.5 w-3.5 text-cyan" />
                <span>Authorized &amp; Confidential Protocol</span>
              </Badge>
            </div>

            <Heading as="h1" variant="display" dark data-gsap-stagger className="max-w-4xl">
              {service.title}
            </Heading>

            <Text variant="lead" tone="on-dark-muted" data-gsap-stagger className="max-w-3xl">
              {service.tagline}
            </Text>

            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-2">
              <ButtonLink href="/contact" variant="accent" size="lg">
                <span>Request This Investigation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline-light" size="lg">
                <span>Browse All Services</span>
              </ButtonLink>
            </div>
          </GsapHeroAccent>
        </Container>
      </Section>

      {/* 2. Service Introduction & 3. Purpose of Investigation */}
      <Section tone="white" spacing="default">
        <Container>
          <GsapScrollReveal className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div data-scroll-item className="space-y-5 lg:col-span-6">
              <Eyebrow>Service Introduction</Eyebrow>
              <Heading as="h2" variant="h2">
                Fact-Based Verification for {service.shortTitle}
              </Heading>
              <Text variant="lead" tone="secondary">
                {service.introduction}
              </Text>

              <div className="rounded-xl border border-royal/20 bg-surface p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
                  <div>
                    <p className="font-heading text-sm font-semibold text-navy">
                      Authorization &amp; Confidentiality Stewardship
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {service.authorizationNotice}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div data-scroll-item className="lg:col-span-6">
              <Card tone="tinted" interactive={false} className="h-full bg-surface/85 p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-4">
                  <Eyebrow>Purpose of Investigation</Eyebrow>
                  <IconFrame tone="royal">
                    <ClipboardCheck className="h-5 w-5" />
                  </IconFrame>
                </div>

                <ul className="mt-6 space-y-4">
                  {service.purpose.map((reason) => (
                    <li key={reason} className="flex items-start gap-3 text-sm text-ink-secondary sm:text-base">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-royal" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </GsapScrollReveal>
        </Container>
      </Section>

      {/* 4. Scope of Verification & 6. Relevant Verification Points */}
      <Section tone="light" spacing="default" withGrid>
        <Container>
          <GsapScrollReveal className="grid gap-8 lg:grid-cols-12">
            <div data-scroll-item className="lg:col-span-5">
              <Card tone="white" interactive={false} className="h-full">
                <Eyebrow>Scope of Verification</Eyebrow>
                <Heading as="h2" variant="h3" className="mt-3">
                  Boundaries &amp; Operational Coverage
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
                    <Eyebrow>Relevant Verification Points</Eyebrow>
                    <Heading as="h2" variant="h3" className="mt-2">
                      Key Elements Verified During Review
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
            title="How Our Team Executes This Verification"
            description="Every stage follows documented verification protocols designed for clarity, lawful conduct, and evidentiary reliability."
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

      {/* 7. Reporting Process */}
      <Section tone="white" spacing="default">
        <Container>
          <SectionHeader
            eyebrow="Reporting Process"
            title="Structured Deliverables Ready for Claims & Legal Review"
            description="Observations are compiled into neutral, source-attributed reports separating verified facts from unconfirmed claims."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {service.reportingProcess.map((item, idx) => (
              <MotionHoverCard key={item.title} delay={idx * 0.06}>
                <Card tone="tinted" className="h-full bg-surface/85">
                  <IconFrame tone="navy">
                    <FileText className="h-5 w-5 text-cyan" />
                  </IconFrame>
                  <Heading as="h3" variant="h4" className="mt-5">
                    {item.title}
                  </Heading>
                  <Text variant="body" tone="secondary" className="mt-2 text-sm">
                    {item.detail}
                  </Text>
                </Card>
              </MotionHoverCard>
            ))}
          </div>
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
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Card>
                </Link>
              </MotionHoverCard>
            ))}
          </div>
        </Container>
      </Section>

      {/* 9. Contact CTA */}
      <Section tone="navy-mesh" spacing="compact" withGrid>
        <GsapAmbientOrbs />
        <Container>
          <Card tone="dark" interactive={false} className="p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <Badge variant="cyan">Confidential Intake</Badge>
                <Heading as="h2" variant="h2" dark>
                  Need Support With {service.title}?
                </Heading>
                <Text variant="lead" tone="on-dark-muted">
                  Share your jurisdiction, authorization scope, and verification objectives with our
                  investigative desk.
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
