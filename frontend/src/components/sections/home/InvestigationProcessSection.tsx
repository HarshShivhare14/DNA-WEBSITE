import { ArrowRight } from 'lucide-react';
import { ProcessTimeline } from '@/components/sections/process/ProcessTimeline';
import { ButtonLink, Container, Section, SectionHeader } from '@/components/ui';
import { investigationTimelineSteps } from '@/data/processIndustriesWhyData';

export function InvestigationProcessSection() {
  return (
    <Section id="process" tone="navy" spacing="default" withGrid>
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            dark
            eyebrow="Investigation Process"
            title="Nine-Step Structured Verification Workflow"
            description="Every assignment progresses through clear authorisation, primary-source verification, and objective reporting checkpoints."
          />
          <ButtonLink href="/investigation-process" variant="outline-light" size="md" className="shrink-0">
            <span>View Full Methodology</span>
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-14">
          <ProcessTimeline steps={investigationTimelineSteps} dark />
        </div>
      </Container>
    </Section>
  );
}
