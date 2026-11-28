import { ArrowRight } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { ButtonLink, Card, Container, Heading, Section, SectionHeader, Text } from '@/components/ui';

const processMilestones = [
  {
    step: '01',
    title: 'Enquiry & Scope Review',
    summary:
      'Review initial case context, conflict clearance, and applicable client or legal authorisation.',
  },
  {
    step: '02',
    title: 'Investigation Planning',
    summary:
      'Structure primary-source checkpoints across field locations, facilities, or official registries.',
  },
  {
    step: '03',
    title: 'Lawful Verification',
    summary:
      'Conduct respectful field visits, document checks, and lawful evidence gathering.',
  },
  {
    step: '04',
    title: 'Objective Reporting',
    summary:
      'Verify internal consistency and deliver an objective report exclusively to the authorised client.',
  },
];

export function HomeProcessOverviewSection() {
  return (
    <Section id="process-overview" tone="navy" spacing="default" withGrid>
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            dark
            eyebrow="Investigation Process"
            title="A Structured Nine-Stage Verification Workflow"
            description="Every assignment follows a documented path from confidential intake and authorisation review to objective report delivery."
          />
          <ButtonLink
            href="/investigation-process"
            variant="outline-light"
            size="md"
            className="shrink-0"
          >
            <span>Explore Full Process</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </ButtonLink>
        </div>

        <GsapScrollReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processMilestones.map((item) => (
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
                    {item.summary}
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
