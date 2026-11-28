import { ArrowRight } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ButtonLink, Container, Eyebrow, Heading, Section, Text } from '@/components/ui';
import { homepageFaqs } from '@/data/homepageContent';

export function FaqSection() {
  return (
    <Section id="faq" tone="white" spacing="default">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 lg:col-span-5">
            <Eyebrow>Frequently Asked Questions</Eyebrow>
            <Heading as="h2" variant="h2">
              Clarity on Scope, Compliance &amp; Reporting
            </Heading>
            <Text variant="body" tone="secondary">
              Answers to common operational questions from claims adjusters, SIU leaders, TPAs, and
              litigation counsel before initiating an assignment.
            </Text>
            <div className="pt-2">
              <ButtonLink href="/contact" variant="primary" size="md">
                <span>Ask Our Assignment Desk</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={homepageFaqs} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
