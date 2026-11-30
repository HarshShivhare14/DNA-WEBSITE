import Image from 'next/image';
import { BriefcaseBusiness, Building2, Check, Landmark, Shield, Users } from 'lucide-react';
import { MotionHoverCard } from '@/components/animations/MotionReveal';
import { Card, Heading, IconFrame, Text } from '@/components/ui';
import type { IndustrySectorItem } from '@/data/processIndustriesWhyData';

const sectorIcons = [Building2, Shield, Users, BriefcaseBusiness, Landmark];

export function IndustriesShowcaseGrid({
  industries,
  showFocusAreas = true,
}: {
  industries: IndustrySectorItem[];
  showFocusAreas?: boolean;
}) {
  return (
    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
      {industries.map((industry, idx) => {
        const Icon = sectorIcons[idx % sectorIcons.length] ?? Building2;
        return (
          <MotionHoverCard
            key={industry.id}
            delay={idx * 0.05}
            className={idx === industries.length - 1 ? 'md:col-span-2 lg:col-span-1' : undefined}
          >
            <Card tone="white" padding="none" className="group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
                <Image
                  src={industry.imageSrc}
                  alt={industry.imageAlt}
                  width={960}
                  height={540}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:gap-3">
                  <IconFrame tone="cyan" className="h-9 w-9 shrink-0 bg-navy/85 backdrop-blur-sm">
                    <Icon className="h-4 w-4" />
                  </IconFrame>
                  <span className="max-w-[calc(100%-3rem)] truncate rounded-full border border-white/20 bg-navy/75 px-3 py-1 font-heading text-[11px] font-semibold text-slate-100 backdrop-blur-sm">
                    {industry.subtitle}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <Heading as="h3" variant="h4">
                    {industry.title}
                  </Heading>
                  <Text variant="body" tone="secondary" className="mt-2.5 text-sm">
                    {industry.description}
                  </Text>
                </div>

                {showFocusAreas && (
                  <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-xs text-ink-secondary">
                    {industry.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Card>
          </MotionHoverCard>
        );
      })}
    </div>
  );
}
