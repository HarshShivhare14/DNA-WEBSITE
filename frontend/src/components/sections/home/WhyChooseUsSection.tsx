import { ArrowRight } from 'lucide-react';
import { WhyChooseUsGrid } from '@/components/sections/why-choose-us/WhyChooseUsGrid';
import { ButtonLink, Container, Section, SectionHeader } from '@/components/ui';
import { whyChooseUsPillars } from '@/data/processIndustriesWhyData';

export function WhyChooseUsSection() {
  return (
    <Section id="why-choose-us" tone="light" spacing="default">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Disciplined Conduct, Confidentiality & Objective Reporting"
            description="Organisations rely on our verification practice for lawful field conduct, strict data discipline, and balanced findings."
          />
          <ButtonLink href="/why-choose-us" variant="outline-dark" size="md" className="shrink-0">
            <span>Our Commitments</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </ButtonLink>
        </div>

        <div className="mt-12">
          <WhyChooseUsGrid pillars={whyChooseUsPillars} showDetail={false} cardTone="white" />
        </div>
      </Container>
    </Section>
  );
}
