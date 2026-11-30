import Link from 'next/link';
import { AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  Card,
  Container,
  CtaSection,
  Heading,
  PageHero,
  Section,
  Text,
} from '@/components/ui';
import type { LegalSectionItem } from '@/data/legalContent';

interface LegalDocumentViewProps {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  effectiveDate: string;
  reviewNotice: string;
  sections: LegalSectionItem[];
}

export function LegalDocumentView({
  breadcrumbLabel,
  eyebrow,
  title,
  summary,
  effectiveDate,
  reviewNotice,
  sections,
}: LegalDocumentViewProps) {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: breadcrumbLabel }]}
        eyebrow={eyebrow}
        eyebrowIcon={<ShieldCheck className="h-3.5 w-3.5" />}
        title={title}
        description={summary}
        size="narrow"
      >
        <span className="rounded-full border border-royal/20 bg-white/85 px-3 py-1 font-mono text-xs text-navy shadow-2xs backdrop-blur-sm">
          {effectiveDate}
        </span>
      </PageHero>

      <Section tone="light" spacing="default">
        <Container size="narrow">
          <div className="space-y-6">
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-5 py-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>{reviewNotice}</span>
            </div>

            <Card tone="white" padding="default" interactive={false}>
              <p className="font-heading text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Document Sections
              </p>
              <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-medium text-royal transition hover:underline"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>

            {sections.map((section) => (
              <Card
                key={section.id}
                tone="white"
                padding="lg"
                interactive={false}
                className="space-y-3"
              >
                <div id={section.id} className="scroll-mt-32">
                  <Heading as="h2" variant="h3">
                    {section.heading}
                  </Heading>
                </div>
                {section.paragraphs.map((paragraph) => (
                  <Text key={paragraph} variant="body" tone="secondary">
                    {paragraph}
                  </Text>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 border-t border-border-subtle pt-3 text-sm text-ink-secondary">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}

            <div className="flex justify-end pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-royal hover:text-royal-hover"
              >
                <span>Proceed to Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <CtaSection
        badge="Questions or Compliance Enquiries"
        title="Need Clarification on Intake or Governance?"
        description="Contact our intake desk regarding authorised claim verification scope or enquiry handling."
      />
    </>
  );
}
