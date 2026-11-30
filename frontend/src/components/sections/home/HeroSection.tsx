import Image from 'next/image';
import { ArrowRight, CheckCircle2, Scale, ShieldCheck } from 'lucide-react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { MotionReveal } from '@/components/animations/MotionReveal';
import { Badge, ButtonLink, Container, Heading, Section, Text } from '@/components/ui';

const heroPillars = [
  'Primary-source medical, hospital, motor & life claim verification',
  'Independent field fact-finding with documented chain of custody',
  'Clear chronological dossiers formatted for claims & legal review',
];

export function HeroSection() {
  return (
    <Section
      tone="navy-mesh"
      spacing="none"
      withGrid
      className="border-b border-navy-border pt-28 pb-20 sm:pt-40 sm:pb-28"
    >
      <GsapAmbientOrbs />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <GsapHeroAccent className="space-y-7 lg:col-span-7">
            <div data-gsap-stagger>
              <Badge variant="cyan">
                <Scale className="h-3.5 w-3.5" />
                <span>Independent Claim Investigation Agency</span>
              </Badge>
            </div>

            <Heading as="h1" variant="display" dark data-gsap-stagger>
              Objective Claim Investigations Anchored in Field Evidence.
            </Heading>

            <Text variant="lead" tone="on-dark-muted" className="max-w-2xl" data-gsap-stagger>
              We conduct disciplined medical, hospital, motor, and death claim investigations for
              insurance carriers, third-party administrators, and defense counsel—delivering
              verified facts that protect claim integrity.
            </Text>

            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-1">
              <ButtonLink href="/services" variant="accent" size="lg">
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light" size="lg">
                <span>Contact Us</span>
              </ButtonLink>
            </div>

            <ul
              data-gsap-stagger
              className="grid gap-2.5 border-t border-white/10 pt-6 text-sm text-slate-300"
            >
              {heroPillars.map((pillar) => (
                <li key={pillar} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </GsapHeroAccent>

          <MotionReveal delay={0.14} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-elevated/90 p-3 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.75)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent"
              />
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/hero-investigation.jpg"
                  alt="Modern corporate architecture representing precision claim verification"
                  width={1280}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-auto w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-navy/85 px-3 py-2 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:gap-3 sm:px-4 sm:py-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-cyan" />
                    <span className="truncate font-heading text-xs font-semibold text-white">
                      Lawful Field Verification Protocol
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-cyan sm:text-[11px]">
                    SIU Ready
                  </span>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}
