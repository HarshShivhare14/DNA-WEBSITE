import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { ButtonLink, Container, Eyebrow, Heading, Section, Text } from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';

export function HomeWorkingApproachSection() {
  const { approach } = aboutProfileContent;

  return (
    <Section id="working-approach" tone="light" spacing="default">
      <Container>
        <GsapScrollReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-scroll-item className="space-y-6 lg:col-span-6">
            <Eyebrow>Working Approach</Eyebrow>
            <Heading as="h2" variant="h2">
              {approach.title}
            </Heading>
            <Text variant="lead" tone="secondary">
              {approach.lead}
            </Text>

            <ul className="space-y-3.5 border-t border-border-subtle pt-5">
              {approach.steps.map((step) => (
                <li key={step.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-royal" />
                  <div>
                    <p className="font-heading text-sm font-semibold text-navy">{step.title}</p>
                    <p className="mt-0.5 text-sm text-ink-secondary">{step.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <ButtonLink href="/about#investigation-approach" variant="outline-dark" size="md">
                <span>Read Our Investigation Standards</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
            </div>
          </div>

          <div data-scroll-item className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-white p-3 shadow-[var(--shadow-card)]">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/about-approach.jpg"
                  alt="Structured analytical claim verification desk and folders"
                  width={1024}
                  height={768}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-xs text-slate-200">
                <span>Authorised &amp; Lawful Verification</span>
                <span className="font-mono text-cyan">Documented Chain of Custody</span>
              </div>
            </div>
          </div>
        </GsapScrollReveal>
      </Container>
    </Section>
  );
}
