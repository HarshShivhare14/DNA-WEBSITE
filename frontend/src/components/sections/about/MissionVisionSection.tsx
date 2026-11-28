import { Compass, Eye } from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { Card, Container, Eyebrow, Heading, IconFrame, Section, Text } from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';

export function MissionVisionSection() {
  const { mission, vision } = aboutProfileContent;

  return (
    <Section id="mission-vision" tone="light" spacing="default">
      <Container>
        <div className="grid gap-7 lg:grid-cols-2">
          <MotionHoverCard>
            <Card tone="white" className="flex h-full flex-col justify-between border-t-4 border-t-royal">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <Eyebrow>{mission.eyebrow}</Eyebrow>
                  <IconFrame tone="royal">
                    <Compass className="h-5 w-5" />
                  </IconFrame>
                </div>
                <Heading as="h2" variant="h3">
                  {mission.title}
                </Heading>
                <Text variant="body" tone="secondary">
                  {mission.statement}
                </Text>
              </div>
            </Card>
          </MotionHoverCard>

          <MotionHoverCard delay={0.08}>
            <Card
              tone="dark"
              className="flex h-full flex-col justify-between border-t-4 border-t-cyan bg-navy text-white"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <Eyebrow dark>{vision.eyebrow}</Eyebrow>
                  <IconFrame tone="cyan">
                    <Eye className="h-5 w-5" />
                  </IconFrame>
                </div>
                <Heading as="h2" variant="h3" dark>
                  {vision.title}
                </Heading>
                <Text variant="body" tone="on-dark-muted">
                  {vision.statement}
                </Text>
              </div>
            </Card>
          </MotionHoverCard>
        </div>
      </Container>
    </Section>
  );
}
