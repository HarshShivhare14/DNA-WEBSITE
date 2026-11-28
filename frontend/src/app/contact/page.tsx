import { Lock, ShieldCheck } from 'lucide-react';
import { InquiryFormPreview } from '@/components/sections/InquiryFormPreview';
import { Badge, Container, Eyebrow, Heading, Section, Text } from '@/components/ui';

export default function ContactPage() {
  return (
    <>
      <Section tone="navy-mesh" spacing="compact" withGrid>
        <Container size="narrow">
          <div className="space-y-4">
            <Eyebrow dark>Confidential Intake</Eyebrow>
            <Heading as="h1" variant="h1" dark>
              Request an Investigation Consultation
            </Heading>
            <Text variant="lead" tone="on-dark-muted">
              Submit your assignment overview below. All inquiries are handled under strict
              professional confidentiality.
            </Text>
            <Badge variant="outline-light">
              <Lock className="h-3.5 w-3.5 text-cyan" />
              <span>Direct Review by Investigative Leadership</span>
            </Badge>
          </div>
        </Container>
      </Section>

      <Section tone="light" spacing="default">
        <Container size="narrow">
          <InquiryFormPreview />
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-royal" />
            <span>
              Please omit protected health information or unnecessary personal identifiers in initial
              intake notes.
            </span>
          </p>
        </Container>
      </Section>
    </>
  );
}
