import { ArrowRight } from 'lucide-react';
import { IndustriesShowcaseGrid } from '@/components/sections/industries/IndustriesShowcaseGrid';
import { ButtonLink, Container, Section, SectionHeader } from '@/components/ui';
import { industriesWeServe } from '@/data/processIndustriesWhyData';

export function IndustriesSection() {
  return (
    <Section id="industries" tone="light" spacing="default">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Industries We Serve"
            title="Authorised Support Across the Insurance & Risk Sector"
            description="Dedicated verification workflows tailored for insurance carriers, intermediaries, third-party administrators, corporate teams, and authorised institutions."
          />
          <ButtonLink href="/industries" variant="outline-dark" size="md" className="shrink-0">
            <span>Explore Sectors</span>
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-12">
          <IndustriesShowcaseGrid industries={industriesWeServe} />
        </div>
      </Container>
    </Section>
  );
}
