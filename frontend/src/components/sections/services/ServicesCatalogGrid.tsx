'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Badge, Card, Heading, IconFrame, Text } from '@/components/ui';
import type { InvestigationServiceDetail, ServiceCategory } from '@/data/servicesData';
import { cn } from '@/lib/cn';
import { ServiceIcon } from './ServiceIcon';

const categories: Array<'All Services' | ServiceCategory> = [
  'All Services',
  'Health & Life',
  'Motor & Field',
  'Verification & Records',
];

export function ServicesCatalogGrid({
  services,
}: {
  services: InvestigationServiceDetail[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<'All Services' | ServiceCategory>(
    'All Services'
  );

  const visibleServices =
    selectedCategory === 'All Services'
      ? services
      : services.filter((service) => service.category === selectedCategory);

  return (
    <div className="space-y-10">
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="tablist"
        aria-label="Service categories"
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all duration-200 sm:text-sm cursor-pointer',
                isActive
                  ? 'bg-royal text-white shadow-[var(--shadow-cta)]'
                  : 'border border-border-subtle bg-white text-ink-secondary hover:border-royal/40 hover:text-navy'
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((service, index) => (
          <m.div
            key={service.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
          >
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
                      as="h2"
                      variant="h3"
                      className="transition-colors group-hover:text-royal"
                    >
                      {service.title}
                    </Heading>

                    <Text variant="body" tone="secondary" className="mt-2.5 text-sm">
                      {service.tagline}
                    </Text>

                    {service.purpose[0] && (
                      <div className="mt-4 rounded-xl border border-border-subtle bg-surface/85 p-3.5 text-xs leading-relaxed text-ink-secondary">
                        <span className="font-heading font-semibold uppercase tracking-wider text-royal">
                          Purpose:{' '}
                        </span>
                        <span>{service.purpose[0]}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-border-subtle pt-4 font-heading text-sm font-semibold text-royal">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Card>
            </Link>
          </m.div>
        ))}
      </div>
    </div>
  );
}
