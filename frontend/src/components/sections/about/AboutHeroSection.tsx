import { ArrowRight, ShieldCheck } from 'lucide-react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { Badge, Breadcrumb, ButtonLink, Container, Heading, Section, Text } from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';

export function AboutHeroSection() {
  const { hero } = aboutProfileContent;

  return (
    <Section tone="navy-mesh" spacing="default" withGrid className="border-b border-navy-border">
      <GsapAmbientOrbs />
      <Container>
        <GsapHeroAccent className="max-w-3xl space-y-6">
          <div data-gsap-stagger>
            <Breadcrumb items={[{ label: 'About' }]} dark />
          </div>

          <div data-gsap-stagger>
            <Badge variant="cyan">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{hero.eyebrow}</span>
            </Badge>
          </div>

          <Heading as="h1" variant="display" dark data-gsap-stagger>
            {hero.headline}
          </Heading>

          <Text variant="lead" tone="on-dark-muted" className="max-w-2xl" data-gsap-stagger>
            {hero.subtitle}
          </Text>

          <div data-gsap-stagger className="flex flex-wrap items-center gap-4 pt-2">
            <ButtonLink href="/contact" variant="accent" size="lg">
              <span>Contact Our Team</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href="/services" variant="outline-light" size="lg">
              <span>Explore Services</span>
            </ButtonLink>
          </div>
        </GsapHeroAccent>
      </Container>
    </Section>
  );
}
