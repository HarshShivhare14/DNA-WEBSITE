import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { Card, Container, Heading, Section, SectionHeader, Text } from '@/components/ui';
import { investigationProcess } from '@/data/homepageContent';

export function InvestigationProcessSection() {
  return (
    <Section id="process" tone="navy" spacing="default" withGrid>
      <Container>
        <SectionHeader
          dark
          eyebrow="Investigation Process"
          title="A Structured Four-Stage Verification Workflow"
          description="Every assignment follows a transparent, repeatable methodology from referral triage to final evidentiary delivery."
        />

        <GsapScrollReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {investigationProcess.map((item) => (
            <div key={item.step} data-scroll-item>
              <Card tone="dark" className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan/35 bg-cyan/10 font-mono text-sm font-bold text-cyan">
                    {item.step}
                  </span>
                  <Heading as="h3" variant="h4" dark className="mt-5">
                    {item.title}
                  </Heading>
                  <Text variant="body" tone="on-dark-muted" className="mt-2.5 text-sm">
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
  );
}
