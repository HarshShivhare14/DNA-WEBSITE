import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { ServiceIcon } from '@/components/sections/services/ServiceIcon';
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
import { getAllServices } from '@/data/servicesData';

const featuredSlugs = [
  'medical-claim-investigation',
  'hospital-verification',
  'motor-claim-investigation',
  'accident-investigation',
  'death-claim-investigation',
  'field-investigation',
];

export function HomeServicesPreviewSection() {
  const allServices = getAllServices();
  const featuredServices = featuredSlugs
    .map((slug) => allServices.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const additionalServices = allServices.filter(
    (service) => !featuredSlugs.includes(service.slug)
  );

  return (
    <Section id="services-overview" tone="white" spacing="default">
      <Container>
        {/* 3. Brief Overview of Investigation Services */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Investigation Services"
            title="Specialized Claim Verification Across Nine Disciplines"
            description="From medical and hospital verification to motor, accident, death, and document checks, each discipline operates under proper authorisation and primary-source verification."
          />
          <ButtonLink href="/services" variant="outline-dark" size="md" className="shrink-0">
            <span>Explore All 9 Services</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </ButtonLink>
        </div>

        {/* 4. Featured Service Cards Linking to Individual Service URLs */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => (
            <MotionHoverCard key={service.slug} delay={index * 0.04}>
              <Link href={`/services/${service.slug}`} className="group block h-full">
                <Card tone="white" padding="none" className="flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
                    <Image
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      width={960}
                      height={540}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3">
                      <IconFrame tone="cyan" className="h-9 w-9 bg-navy/85 backdrop-blur-sm">
                        <ServiceIcon iconKey={service.icon} className="h-4 w-4" />
                      </IconFrame>
                      <Badge variant="outline-light" className="bg-navy/75 text-[11px]">
                        {service.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <Heading
                        as="h3"
                        variant="h3"
                        className="transition-colors group-hover:text-royal"
                      >
                        {service.title}
                      </Heading>
                      <Text variant="body" tone="secondary" className="mt-2.5 text-sm">
                        {service.tagline}
                      </Text>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 border-t border-border-subtle pt-4 font-heading text-xs font-semibold text-royal">
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Card>
              </Link>
            </MotionHoverCard>
          ))}
        </div>

        {/* Direct links to remaining specialized verification URLs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface px-6 py-4">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Additional Verification Services:
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {additionalServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3.5 py-1.5 font-heading text-xs font-semibold text-navy transition hover:border-royal hover:text-royal"
              >
                <span>{service.title}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
