import { BriefcaseBusiness, Building, Gavel, Landmark, Shield, Users } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { Card, Container, Heading, IconFrame, Section, SectionHeader, Text } from '@/components/ui';
import { industriesServed } from '@/data/homepageContent';

const industryIcons = [Building, Shield, Users, Landmark, BriefcaseBusiness, Gavel];

export function IndustriesSection() {
  return (
    <Section id="industries" tone="light" spacing="default">
      <Container>
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Dedicated Support Across the Claims & Risk Ecosystem"
          description="Tailored field verification workflows aligned to how carriers, TPAs, corporate risk teams, and defense counsel evaluate exposure."
        />

        <GsapScrollReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industriesServed.map((industry, idx) => {
            const Icon = industryIcons[idx % industryIcons.length] ?? Building;
            return (
              <div key={industry.title} data-scroll-item>
                <Card tone="white" className="h-full">
                  <IconFrame tone="royal">
                    <Icon className="h-5 w-5" />
                  </IconFrame>
                  <Heading as="h3" variant="h4" className="mt-4">
                    {industry.title}
                  </Heading>
                  <Text variant="body" tone="secondary" className="mt-2 text-sm">
                    {industry.description}
                  </Text>
                </Card>
              </div>
            );
          })}
        </GsapScrollReveal>
      </Container>
    </Section>
  );
}
