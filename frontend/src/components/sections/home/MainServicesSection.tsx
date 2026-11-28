import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CarFront,
  FileSearch,
  HeartPulse,
  SearchCheck,
  ShieldAlert,
} from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import {
  Badge,
  ButtonLink,
  Card,
  Container,
  Heading,
  IconFrame,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
import { mainServices } from '@/data/homepageContent';

const serviceIcons = [
  HeartPulse,
  Building2,
  CarFront,
  FileSearch,
  ShieldAlert,
  SearchCheck,
];

const serviceSlugLinks: Record<string, string> = {
  'medical-claim-investigation': '/services/medical-claim-investigation',
  'hospital-verification': '/services/hospital-verification',
  'motor-claim-investigation': '/services/motor-claim-investigation',
  'death-claim-investigation': '/services/death-claim-investigation',
  'siu-fraud-support': '/services/field-investigation',
  'background-asset-checks': '/services/document-verification',
};

export function MainServicesSection() {
  return (
    <Section id="services" tone="white" spacing="default">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Investigation Services"
            title="Core Claim Verification Capabilities"
            description="Focused field investigation and institutional corroboration disciplines built for insurers, TPAs, and legal counsel."
          />
          <ButtonLink href="/services" variant="outline-dark" size="md" className="shrink-0">
            <span>View Full Practice Scope</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mainServices.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length] ?? SearchCheck;
            const targetHref = serviceSlugLinks[service.slug] ?? '/services';
            return (
              <MotionHoverCard key={service.id} delay={index * 0.05}>
                <Link href={targetHref} className="group block h-full">
                  <Card tone="white" className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <IconFrame tone="royal">
                          <Icon className="h-5 w-5" />
                        </IconFrame>
                        <Badge variant="light">{service.category}</Badge>
                      </div>
                      <Heading
                        as="h3"
                        variant="h3"
                        className="mt-5 transition-colors group-hover:text-royal"
                      >
                        {service.title}
                      </Heading>
                      <Text variant="body" tone="secondary" className="mt-2.5">
                        {service.summary}
                      </Text>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-border-subtle pt-4">
                      <ul className="space-y-2 text-xs font-medium text-ink-secondary">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-royal">
                        <span>Explore Scope</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Card>
                </Link>
              </MotionHoverCard>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
