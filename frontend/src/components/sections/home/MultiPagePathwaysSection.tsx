import Link from 'next/link';
import { ArrowRight, Building2, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { Card, Container, Heading, IconFrame, Section, SectionHeader, Text } from '@/components/ui';

const pathways = [
  {
    href: '/investigation-process',
    eyebrow: 'Methodology',
    title: 'Nine-Step Investigation Process',
    description:
      'Explore how referrals progress from scope and authorisation review to lawful evidence collection and objective reporting.',
    cta: 'View Investigation Process',
    icon: ClipboardCheck,
  },
  {
    href: '/industries',
    eyebrow: 'Sectors Served',
    title: 'Industries & Authorised Institutions',
    description:
      'See how we support insurance companies, intermediaries, Third Party Administrators, corporate teams, and authorised institutions.',
    cta: 'Explore Industries',
    icon: Building2,
  },
  {
    href: '/why-choose-us',
    eyebrow: 'Agency Standards',
    title: 'Why Organisations Choose Us',
    description:
      'Review our commitments to confidential handling, attention to detail, objective reporting, and responsible verification.',
    cta: 'View Our Commitments',
    icon: ShieldCheck,
  },
];

export function MultiPagePathwaysSection() {
  return (
    <Section tone="light" spacing="default" withGrid>
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Explore Our Practice"
          title="Dedicated Pages for Process, Sectors & Standards"
          description="Navigate directly to detailed documentation covering our workflow, authorised client sectors, and verification safeguards."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pathways.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionHoverCard key={item.href} delay={idx * 0.06}>
                <Link href={item.href} className="group block h-full">
                  <Card tone="white" className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <IconFrame tone="royal">
                          <Icon className="h-5 w-5" />
                        </IconFrame>
                        <span className="font-heading text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          {item.eyebrow}
                        </span>
                      </div>
                      <Heading
                        as="h3"
                        variant="h3"
                        className="mt-5 transition-colors group-hover:text-royal"
                      >
                        {item.title}
                      </Heading>
                      <Text variant="body" tone="secondary" className="mt-2.5 text-sm">
                        {item.description}
                      </Text>
                    </div>

                    <span className="mt-6 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-royal">
                      <span>{item.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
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
