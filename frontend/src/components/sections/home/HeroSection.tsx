import Image from 'next/image';
import { ArrowRight, CheckCircle2, Scale, ShieldCheck } from 'lucide-react';
import { GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { HeroWaveBackdrop } from '@/components/animations/HeroWaveBackdrop';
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
      tone="pearl-wave"
      spacing="none"
      withGrid
      className="border-b border-slate-200/80 pt-28 pb-18 sm:pt-36 sm:pb-24"
    >
      <HeroWaveBackdrop />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <GsapHeroAccent className="space-y-6 lg:col-span-7">
            <div data-gsap-stagger>
              <Badge variant="royal" className="bg-white/85 shadow-2xs backdrop-blur-sm">
                <Scale className="h-3.5 w-3.5" />
                <span>Independent Claim Investigation Agency</span>
              </Badge>
            </div>

            <Heading as="h1" variant="display" dark={false} data-gsap-stagger>
              Objective Claim Investigations Anchored in Field Evidence.
            </Heading>

            <Text variant="lead" tone="secondary" className="max-w-2xl" data-gsap-stagger>
              We conduct disciplined medical, hospital, motor, and death claim investigations for
              insurance carriers, third-party administrators, and defense counsel—delivering
              verified facts that protect claim integrity.
            </Text>

            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-1">
              <ButtonLink
                href="/services"
                variant="secondary"
                size="lg"
                shape="pill"
                className="bg-navy text-white shadow-[0_14px_30px_-12px_rgba(7,23,43,0.55)] hover:bg-royal"
              >
                <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#00C8FF]" />
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="outline-dark"
                size="lg"
                shape="pill"
                className="bg-white/80 backdrop-blur-sm"
              >
                <span>Contact Us</span>
              </ButtonLink>
            </div>

            <ul
              data-gsap-stagger
              className="grid gap-2.5 border-t border-slate-200/90 pt-6 text-sm text-ink-secondary"
            >
              {heroPillars.map((pillar) => (
                <li key={pillar} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </GsapHeroAccent>

          <MotionReveal delay={0.12} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white bg-white/85 p-3 shadow-[0_28px_64px_-22px_rgba(21,94,239,0.22)] backdrop-blur-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-royal/60 to-transparent"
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
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/15 to-transparent"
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
