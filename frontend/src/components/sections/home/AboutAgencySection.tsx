import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { ButtonLink, Container, Eyebrow, Heading, Section, Text } from '@/components/ui';
import { agencyOverview } from '@/data/homepageContent';

export function AboutAgencySection() {
  return (
    <Section id="about" tone="light" spacing="default">
      <Container>
        <GsapScrollReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-scroll-item className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-white p-3 shadow-[var(--shadow-card)]">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/about-agency.jpg"
                  alt="Analytical dossier review workspace at our claim investigation agency"
                  width={1024}
                  height={768}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-xs font-medium text-ink-secondary">
                <span>Primary-Source Verification</span>
                <span className="font-heading font-semibold text-royal">Zero Contingency Bias</span>
              </div>
            </div>
          </div>

          <div data-scroll-item className="space-y-6 lg:col-span-7">
            <Eyebrow>{agencyOverview.eyebrow}</Eyebrow>
            <Heading as="h2" variant="h2">
              {agencyOverview.title}
            </Heading>
            <Text variant="lead" tone="primary" className="font-medium">
              {agencyOverview.lead}
            </Text>
            <Text variant="body" tone="secondary">
              {agencyOverview.body}
            </Text>

            <ul className="space-y-3 border-t border-border-subtle pt-5">
              {agencyOverview.principles.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-3 text-sm font-medium text-navy"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <ButtonLink href="/about" variant="outline-dark" size="md">
                <span>Learn About Our Governance</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
            </div>
          </div>
        </GsapScrollReveal>
      </Container>
    </Section>
  );
}
