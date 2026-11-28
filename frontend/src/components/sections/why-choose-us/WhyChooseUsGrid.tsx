import { Eye, FileCheck2, Layers, Lock, Scale, ShieldCheck } from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { Card, Heading, IconFrame, Text } from '@/components/ui';
import type { WhyChooseUsItem } from '@/data/processIndustriesWhyData';

const pillarIcons = [Scale, Lock, Layers, FileCheck2, Eye, ShieldCheck];

export function WhyChooseUsGrid({
  pillars,
  showDetail = true,
  cardTone = 'tinted',
}: {
  pillars: WhyChooseUsItem[];
  showDetail?: boolean;
  cardTone?: 'white' | 'tinted';
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {pillars.map((item, idx) => {
        const Icon = pillarIcons[idx % pillarIcons.length] ?? ShieldCheck;
        return (
          <MotionHoverCard key={item.id} delay={idx * 0.05}>
            <Card
              tone={cardTone}
              className={
                cardTone === 'tinted'
                  ? 'flex h-full flex-col justify-between bg-surface/85'
                  : 'flex h-full flex-col justify-between'
              }
            >
              <div>
                <IconFrame tone="navy">
                  <Icon className="h-5 w-5 text-cyan" />
                </IconFrame>
                <Heading as="h3" variant="h4" className="mt-5">
                  {item.title}
                </Heading>
                <Text variant="body" tone="secondary" className="mt-2.5 text-sm">
                  {item.summary}
                </Text>
              </div>

              {showDetail && (
                <p className="mt-5 border-t border-border-subtle pt-4 text-xs leading-relaxed text-ink-muted">
                  {item.practiceDetail}
                </p>
              )}
            </Card>
          </MotionHoverCard>
        );
      })}
    </div>
  );
}
