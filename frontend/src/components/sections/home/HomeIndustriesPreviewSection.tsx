import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, Building2, Landmark, Shield, Users } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import {
  ButtonLink,
  Card,
  Container,
  Heading,
  IconFrame,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
import { industriesWeServe } from '@/data/processIndustriesWhyData';

const sectorIcons = [Building2, Shield, Users, BriefcaseBusiness, Landmark];

export function HomeIndustriesPreviewSection() {
  return (
    <Section id="industries-preview" tone="white" spacing="default">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Industries We Serve"
            title="Trusted Support for Authorised Organisations"
            description="Tailored verification workflows built for insurance carriers, intermediaries, Third Party Administrators, corporations, and authorised institutions."
          />
          <ButtonLink href="/industries" variant="outline-dark" size="md" className="shrink-0">
            <span>View All Industries</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </ButtonLink>
        </div>

        <GsapScrollReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {industriesWeServe.map((sector, idx) => {
            const Icon = sectorIcons[idx % sectorIcons.length] ?? Building2;
            return (
              <div
                key={sector.id}
                data-scroll-item
                className={idx === industriesWeServe.length - 1 ? 'sm:col-span-2 lg:col-span-1' : undefined}
              >
                <Link href="/industries" className="group block h-full">
                  <Card tone="tinted" padding="compact" className="flex h-full flex-col justify-between bg-surface/85">
                    <div>
                      <IconFrame tone="royal" className="h-10 w-10">
                        <Icon className="h-4 w-4" />
                      </IconFrame>
                      <Heading
                        as="h3"
                        variant="h4"
                        className="mt-4 text-base transition-colors group-hover:text-royal"
                      >
                        {sector.title}
                      </Heading>
                      <Text variant="caption" tone="muted" className="mt-1.5">
                        {sector.subtitle}
                      </Text>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-heading text-xs font-semibold text-royal">
                      <span>Sector Scope</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Card>
                </Link>
              </div>
            );
          })}
        </GsapScrollReveal>
      </Container>
    </Section>
  );
}
