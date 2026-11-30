import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { HeroWaveBackdrop } from '@/components/animations/HeroWaveBackdrop';
import { Badge, Breadcrumb, ButtonLink, Container, Heading, Section, Text } from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';

const agencyPillars = [
  'Primary-source verification over desk assumptions',
  'Strictly non-contingent, neutral evidentiary reporting',
  'Confidential handling with documented chain of custody',
];

export function AboutHeroSection() {
  const { hero } = aboutProfileContent;

  return (
    <Section
      tone="pearl-wave"
      spacing="none"
      withGrid
      className="border-b border-slate-200/80 pt-28 pb-14 sm:pt-36 sm:pb-20"
    >
      <HeroWaveBackdrop />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <GsapHeroAccent className="space-y-6 lg:col-span-7">
            <div data-gsap-stagger>
              <Breadcrumb items={[{ label: 'About' }]} dark={false} />
            </div>

            <div data-gsap-stagger>
              <Badge variant="royal" className="bg-white/85 shadow-2xs backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{hero.eyebrow}</span>
              </Badge>
            </div>

            <Heading as="h1" variant="display" dark={false} data-gsap-stagger>
              {hero.headline}
            </Heading>

            <Text variant="lead" tone="secondary" className="max-w-2xl" data-gsap-stagger>
              {hero.subtitle}
            </Text>

            <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-2">
              <ButtonLink
                href="/contact"
                variant="secondary"
                size="lg"
                shape="pill"
                className="bg-navy text-white shadow-[0_14px_30px_-12px_rgba(7,23,43,0.55)] hover:bg-royal"
              >
                <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#00C8FF]" />
                <span>Contact Our Team</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink
                href="/services"
                variant="outline-dark"
                size="lg"
                shape="pill"
                className="bg-white/80 backdrop-blur-sm"
              >
                <span>Explore Services</span>
              </ButtonLink>
            </div>
          </GsapHeroAccent>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-navy-elevated/90 p-6 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-cyan">
                  Agency Mandate Snapshot
                </span>
                <Lock className="h-4 w-4 text-cyan" />
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {agencyPillars.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-center">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="font-heading text-xl font-extrabold text-white">9</p>
                  <p className="mt-0.5 text-[11px] text-slate-300">Core Disciplines</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="font-heading text-xl font-extrabold text-white">10</p>
                  <p className="mt-0.5 text-[11px] text-slate-300">Insurer &amp; TPA Portfolios</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
