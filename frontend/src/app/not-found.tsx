import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Badge, ButtonLink, Container, Heading, Section, Text } from '@/components/ui';

export default function NotFoundPage() {
  return (
    <Section tone="navy-mesh" spacing="spacious" withGrid className="min-h-[60vh] flex items-center">
      <Container size="narrow">
        <div className="space-y-6 text-center">
          <Badge variant="cyan" className="mx-auto">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>404 · Page Not Found</span>
          </Badge>
          <Heading as="h1" variant="h1" dark>
            The Requested Page Could Not Be Located
          </Heading>
          <Text variant="lead" tone="on-dark-muted" className="mx-auto max-w-xl">
            The resource may have moved or the URL may be incorrect. Return to the agency overview
            or explore our verification services.
          </Text>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <ButtonLink href="/" variant="accent" size="lg">
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </ButtonLink>
            <ButtonLink href="/services" variant="outline-light" size="lg">
              <span>Explore Services</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
