import type { Metadata } from 'next';
import { Lock } from 'lucide-react';
import { GsapAmbientOrbs, GsapHeroAccent } from '@/components/animations/GsapHeroAccent';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ContactDetailsPanel } from '@/components/sections/contact/ContactDetailsPanel';
import { ContactEnquiryForm } from '@/components/sections/contact/ContactEnquiryForm';
import { Badge, Container, Eyebrow, Heading, Section, Text } from '@/components/ui';
import { contactPageContent } from '@/data/contactContent';
import { getAllServices } from '@/data/servicesData';
import { publicEnv } from '@/lib/env';
import { buildFaqJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Submit a confidential business enquiry to our Claim Investigation Agency for medical, hospital, motor, death, field, address, employment, or document verification.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contact ${publicEnv.agencyName} | Confidential Business Enquiry`,
    description:
      'Connect with our intake desk to scope authorised claim investigation and verification assignments.',
    url: '/contact',
    type: 'website',
  },
};

export default function ContactPage() {
  const { hero, faqs } = contactPageContent;
  const serviceOptions = getAllServices().map((service) => ({
    slug: service.slug,
    title: service.title,
  }));
  const faqJsonLd = buildFaqJsonLd(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. Premium Contact Hero */}
      <Section tone="navy-mesh" spacing="compact" withGrid className="border-b border-navy-border">
        <GsapAmbientOrbs />
        <Container>
          <GsapHeroAccent className="max-w-3xl space-y-5">
            <div data-gsap-stagger>
              <Badge variant="cyan">
                <Lock className="h-3.5 w-3.5" />
                <span>{hero.eyebrow}</span>
              </Badge>
            </div>
            <Heading as="h1" variant="display" dark data-gsap-stagger>
              {hero.headline}
            </Heading>
            <Text variant="lead" tone="on-dark-muted" data-gsap-stagger>
              {hero.subtitle}
            </Text>
          </GsapHeroAccent>
        </Container>
      </Section>

      {/* 2. Contact Details & Business Enquiry Form */}
      <Section tone="light" spacing="default">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <ContactDetailsPanel />
            </div>
            <div className="lg:col-span-7">
              <ContactEnquiryForm serviceOptions={serviceOptions} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Contact & Intake FAQ */}
      <Section id="contact-faq" tone="white" spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 lg:col-span-5">
              <Eyebrow>Intake FAQ</Eyebrow>
              <Heading as="h2" variant="h2">
                Questions Before Submitting an Enquiry
              </Heading>
              <Text variant="body" tone="secondary">
                Guidance on what to include during initial scoping and how confidential materials
                are handled once authorisation is confirmed.
              </Text>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
