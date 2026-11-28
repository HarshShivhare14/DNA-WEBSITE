'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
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
      <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Service categories">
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((service, index) => (
          <motion.div
            key={service.slug}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
          >
            <Link href={`/services/${service.slug}`} className="group block h-full">
              <Card tone="white" className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <IconFrame tone="royal">
                      <ServiceIcon iconKey={service.icon} />
                    </IconFrame>
                    <Badge variant="light">{service.category}</Badge>
                  </div>

                  <Heading
                    as="h2"
                    variant="h3"
                    className="mt-5 transition-colors group-hover:text-royal"
                  >
                    {service.title}
                  </Heading>
                  <Text variant="body" tone="secondary" className="mt-2.5 text-sm">
                    {service.tagline}
                  </Text>

                  <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-xs text-ink-secondary">
                    {service.verificationPoints.slice(0, 3).map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center gap-2 font-heading text-sm font-semibold text-royal">
                  <span>View Service Scope</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
