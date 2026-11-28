import { Clock, FileCheck2, Lock, Scale, ShieldCheck, Target } from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { Card, Container, Heading, IconFrame, Section, SectionHeader, Text } from '@/components/ui';
import { whyChooseUs } from '@/data/homepageContent';

const differentiatorIcons = [Scale, Target, ShieldCheck, Lock, FileCheck2, Clock];

export function WhyChooseUsSection() {
  return (
    <Section id="why-choose-us" tone="white" spacing="default">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Why Choose Us"
          title="Built for Claims Accuracy, Compliance & Evidentiary Clarity"
          description="Organizations trust our investigative discipline because every report relies on direct verification rather than assumptions."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, idx) => {
            const Icon = differentiatorIcons[idx % differentiatorIcons.length] ?? ShieldCheck;
            return (
              <MotionHoverCard key={item.title} delay={idx * 0.05}>
                <Card tone="tinted" className="h-full bg-surface/80">
                  <IconFrame tone="navy">
                    <Icon className="h-5 w-5 text-cyan" />
                  </IconFrame>
                  <Heading as="h3" variant="h4" className="mt-5">
                    {item.title}
                  </Heading>
                  <Text variant="body" tone="secondary" className="mt-2 text-sm">
                    {item.description}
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
