import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { Container, Eyebrow, Heading, Section, Text } from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';

export function AboutIntroSection() {
  const { introduction } = aboutProfileContent;

  return (
    <Section id="agency-introduction" tone="white" spacing="default">
      <Container>
        <GsapScrollReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-scroll-item className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface p-3 shadow-[var(--shadow-card)]">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/about-agency.jpg"
                  alt="Claim investigation dossier review and verification workspace"
                  width={1024}
                  height={768}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-4 py-3 text-xs font-medium text-ink-secondary">
                <span>Independent Verification Practice</span>
                <span className="font-heading font-semibold text-royal">Field-First Mandate</span>
              </div>
            </div>
          </div>

          <div data-scroll-item className="space-y-5 lg:col-span-7">
            <Eyebrow>{introduction.eyebrow}</Eyebrow>
            <Heading as="h2" variant="h2">
              {introduction.title}
            </Heading>
            <Text variant="lead" tone="primary" className="font-medium">
              {introduction.lead}
            </Text>
            {introduction.paragraphs.map((paragraph) => (
              <Text key={paragraph} variant="body" tone="secondary">
                {paragraph}
              </Text>
            ))}

            <ul className="space-y-2.5 border-t border-border-subtle pt-5">
              {introduction.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-navy">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </GsapScrollReveal>
      </Container>
    </Section>
  );
}
