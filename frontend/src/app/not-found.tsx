import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { HeroWaveBackdrop } from '@/components/animations/HeroWaveBackdrop';
import { Badge, ButtonLink, Container, Heading, Section, Text } from '@/components/ui';

export default function NotFoundPage() {
  return (
    <Section
      tone="pearl-wave"
      spacing="none"
      withGrid
      className="flex min-h-[75vh] items-center pt-32 pb-24"
    >
      <HeroWaveBackdrop />
      <Container size="narrow">
        <div className="space-y-6 text-center">
          <Badge variant="royal" className="mx-auto bg-white/85 shadow-2xs backdrop-blur-sm">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>404 · Page Not Found</span>
          </Badge>
          <Heading as="h1" variant="h1" dark={false}>
            The Requested Page Could Not Be Located
          </Heading>
          <Text variant="lead" tone="secondary" className="mx-auto max-w-xl">
            The resource may have moved or the URL may be incorrect. Return to the agency overview
            or explore our verification services.
          </Text>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <ButtonLink
              href="/"
              variant="secondary"
              size="lg"
              shape="pill"
              className="bg-navy text-white shadow-[0_14px_30px_-12px_rgba(7,23,43,0.55)] hover:bg-royal"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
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
        </div>
      </Container>
    </Section>
  );
}
