import { BookOpenCheck, CheckSquare, EyeOff, Scale, Search, Shield } from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { Card, Container, Heading, IconFrame, Section, SectionHeader, Text } from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';

const valueIcons = [Scale, Shield, EyeOff, Search, BookOpenCheck, CheckSquare];

export function CoreValuesSection() {
  return (
    <Section id="core-values" tone="white" spacing="default">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Our Core Values"
          title="Principles Guiding Every Field Assignment"
          description="Every investigator and reviewer operates under clear ethical principles designed to protect factual accuracy and stakeholder trust."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aboutProfileContent.coreValues.map((value, idx) => {
            const Icon = valueIcons[idx % valueIcons.length] ?? Shield;
            return (
              <MotionHoverCard key={value.title} delay={idx * 0.05}>
                <Card tone="tinted" className="h-full bg-surface/85">
                  <IconFrame tone="royal">
                    <Icon className="h-5 w-5" />
                  </IconFrame>
                  <Heading as="h3" variant="h4" className="mt-5">
                    {value.title}
                  </Heading>
                  <Text variant="body" tone="secondary" className="mt-2 text-sm">
                    {value.description}
                  </Text>
                </Card>
              </MotionHoverCard>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
