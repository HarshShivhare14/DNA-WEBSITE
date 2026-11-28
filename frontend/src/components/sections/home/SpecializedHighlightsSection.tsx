import Link from 'next/link';
import { ArrowRight, Building2, CarFront, Check, FileHeart, HeartPulse } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import {
  Badge,
  Card,
  Container,
  Heading,
  IconFrame,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
import { specializedHighlights, type SpecializedHighlight } from '@/data/homepageContent';

const highlightIconMap: Record<SpecializedHighlight['id'], typeof HeartPulse> = {
  medical: HeartPulse,
  hospital: Building2,
  motor: CarFront,
  death: FileHeart,
};

const highlightSlugMap: Record<SpecializedHighlight['id'], string> = {
  medical: '/services/medical-claim-investigation',
  hospital: '/services/hospital-verification',
  motor: '/services/motor-claim-investigation',
  death: '/services/death-claim-investigation',
};

export function SpecializedHighlightsSection() {
  return (
    <Section id="specializations" tone="light" spacing="default" withGrid>
      <Container>
        <SectionHeader
          eyebrow="Specialized Practice Highlights"
          title="Deep-Dive Verification Across Critical Claim Categories"
          description="Dedicated investigative methodologies tailored to the evidentiary realities of medical, hospital, motor, and death claims."
        />

        <GsapScrollReveal className="mt-12 grid gap-7 lg:grid-cols-2">
          {specializedHighlights.map((item) => {
            const Icon = highlightIconMap[item.id];
            return (
              <div key={item.id} id={`${item.id}-claims`} data-scroll-item>
                <Card tone="white" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <IconFrame tone="royal">
                        <Icon className="h-5 w-5" />
                      </IconFrame>
                      <Badge variant="royal">{item.eyebrow}</Badge>
                    </div>

                    <Heading as="h3" variant="h3" className="mt-5">
                      {item.title}
                    </Heading>
                    <Text variant="body" tone="secondary" className="mt-2.5">
                      {item.summary}
                    </Text>

                    <ul className="mt-5 space-y-2.5 border-t border-border-subtle pt-5 text-sm text-ink-secondary">
                      {item.verificationPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="rounded-xl border border-royal/15 bg-surface px-4 py-3 text-xs font-medium text-navy">
                      <span className="font-heading font-bold text-royal">Outcome Focus: </span>
                      {item.outcomeFocus}
                    </div>
                    <Link
                      href={highlightSlugMap[item.id]}
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-royal transition hover:text-royal-hover"
                    >
                      <span>View {item.eyebrow} Scope</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Card>
              </div>
            );
          })}
        </GsapScrollReveal>
      </Container>
    </Section>
  );
}
