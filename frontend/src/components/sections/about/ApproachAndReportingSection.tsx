import Image from 'next/image';
import { Check, FileCheck2, Lock, ShieldCheck } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import {
  Card,
  Container,
  Eyebrow,
  Heading,
  IconFrame,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';

export function ApproachAndReportingSection() {
  const { approach, confidentiality, objectiveReporting } = aboutProfileContent;

  return (
    <>
      {/* 6. Professional Investigation Approach (Split Layout) */}
      <Section id="investigation-approach" tone="light" spacing="default">
        <Container>
          <GsapScrollReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div data-scroll-item className="space-y-6 lg:col-span-6">
              <Eyebrow>{approach.eyebrow}</Eyebrow>
              <Heading as="h2" variant="h2">
                {approach.title}
              </Heading>
              <Text variant="lead" tone="secondary">
                {approach.lead}
              </Text>

              <div className="space-y-4 pt-2">
                {approach.steps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-border-subtle bg-white p-5 shadow-[var(--shadow-card)]"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-royal/10 font-mono text-xs font-bold text-royal">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-heading text-base font-semibold text-navy">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div data-scroll-item className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-white p-3 shadow-[var(--shadow-card)]">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src="/images/about-approach.jpg"
                    alt="Structured claim verification briefing table and analytical folders"
                    width={1024}
                    height={768}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-xs text-slate-200">
                  <span>Multi-Source Field Corroboration</span>
                  <span className="font-mono text-cyan">Verified Workflow</span>
                </div>
              </div>
            </div>
          </GsapScrollReveal>
        </Container>
      </Section>

      {/* 7. Confidentiality & Responsible Information Handling */}
      <Section id="confidentiality" tone="navy" spacing="default" withGrid>
        <Container>
          <SectionHeader
            dark
            eyebrow={confidentiality.eyebrow}
            title={confidentiality.title}
            description={confidentiality.summary}
          />

          <GsapScrollReveal className="mt-12 grid gap-6 md:grid-cols-2">
            {confidentiality.commitments.map((item) => (
              <div key={item.title} data-scroll-item>
                <Card tone="dark" className="h-full">
                  <div className="flex items-start gap-4">
                    <IconFrame tone="cyan" className="shrink-0">
                      <Lock className="h-5 w-5" />
                    </IconFrame>
                    <div>
                      <Heading as="h3" variant="h4" dark>
                        {item.title}
                      </Heading>
                      <Text variant="body" tone="on-dark-muted" className="mt-2 text-sm">
                        {item.detail}
                      </Text>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </GsapScrollReveal>
        </Container>
      </Section>

      {/* 8. Objective Reporting (Split Highlight) */}
      <Section id="objective-reporting" tone="white" spacing="default">
        <Container>
          <GsapScrollReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div data-scroll-item className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-navy-border bg-navy-mesh p-7 text-white shadow-[0_24px_48px_-20px_rgba(7,23,43,0.45)] sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-corporate-grid opacity-70" />
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <IconFrame tone="cyan">
                      <FileCheck2 className="h-5 w-5" />
                    </IconFrame>
                    <span className="font-mono text-xs uppercase tracking-widest text-cyan">
                      Dossier Architecture
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white">
                    Structured Evidentiary Deliverables
                  </h3>
                  <div className="space-y-3 text-sm text-slate-200">
                    {[
                      'Executive Summary & Trigger Assessment',
                      'Chronological Field & Institutional Timeline',
                      'Source-Attributed Findings & Statements',
                      'Date-Stamped Photographic & Documentary Exhibits',
                    ].map((sectionLabel) => (
                      <div
                        key={sectionLabel}
                        className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5"
                      >
                        <ShieldCheck className="h-4 w-4 shrink-0 text-cyan" />
                        <span>{sectionLabel}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div data-scroll-item className="space-y-6 lg:col-span-7">
              <Eyebrow>{objectiveReporting.eyebrow}</Eyebrow>
              <Heading as="h2" variant="h2">
                {objectiveReporting.title}
              </Heading>
              <Text variant="lead" tone="secondary">
                {objectiveReporting.lead}
              </Text>

              <ul className="space-y-3.5 border-t border-border-subtle pt-5">
                {objectiveReporting.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink-secondary sm:text-base">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-royal" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GsapScrollReveal>
        </Container>
      </Section>
    </>
  );
}
