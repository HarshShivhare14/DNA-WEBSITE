import { ArrowRight } from 'lucide-react';
import { WhyChooseUsGrid } from '@/components/sections/why-choose-us/WhyChooseUsGrid';
import { ButtonLink, Container, Section, SectionHeader } from '@/components/ui';
import { whyChooseUsPillars } from '@/data/processIndustriesWhyData';

export function WhyChooseUsSection() {
  return (
    <Section id="why-choose-us" tone="white" spacing="default">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Disciplined Conduct, Confidentiality & Objective Reporting"
            description="Organizations rely on our verification practice because every assignment adheres to clear ethical, operational, and evidentiary standards."
          />
          <ButtonLink href="/why-choose-us" variant="outline-dark" size="md" className="shrink-0">
            <span>Why Partner With Us</span>
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-12">
          <WhyChooseUsGrid pillars={whyChooseUsPillars} />
        </div>
      </Container>
    </Section>
  );
}
