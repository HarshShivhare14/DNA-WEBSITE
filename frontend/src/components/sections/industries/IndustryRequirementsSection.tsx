import Link from 'next/link';
import { ArrowRight, ClipboardCheck, FileCheck2, Lock } from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { Card, Container, Heading, Section, SectionHeader, Text } from '@/components/ui';
import { industrySpecificRequirements } from '@/data/processIndustriesWhyData';

export function IndustryRequirementsSection() {
  return (
    <Section id="industry-requirements" tone="white" spacing="default">
      <Container>
        <SectionHeader
          eyebrow="Industry-Specific Investigation Requirements"
          title="Verification Frameworks Matched to Sector Governance"
          description="Each sector operates under distinct statutory, authorisation, and documentation requirements. Our workflow adapts to those operational realities."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {industrySpecificRequirements.map((item, idx) => (
            <MotionHoverCard key={item.sector} delay={idx * 0.06}>
              <Card tone="tinted" className="flex h-full flex-col justify-between bg-surface/85">
                <div className="space-y-4">
                  <Heading as="h3" variant="h3">
                    {item.sector}
                  </Heading>

                  <div className="space-y-3 border-t border-border-subtle pt-4 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Lock className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                      <div>
                        <p className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                          Authorisation Basis
                        </p>
                        <Text variant="body" tone="secondary" className="mt-0.5 text-sm">
                          {item.authorisationBasis}
                        </Text>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                      <div>
                        <p className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                          Typical Verification Scope
                        </p>
                        <Text variant="body" tone="secondary" className="mt-0.5 text-sm">
                          {item.typicalScope}
                        </Text>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                      <div>
                        <p className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                          Reporting Focus
                        </p>
                        <Text variant="body" tone="secondary" className="mt-0.5 text-sm">
                          {item.reportFocus}
                        </Text>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <Link
                    href={item.recommendedServiceSlug}
                    className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-royal transition hover:text-royal-hover"
                  >
                    <span>Explore {item.recommendedServiceLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            </MotionHoverCard>
          ))}
        </div>
      </Container>
    </Section>
  );
}
