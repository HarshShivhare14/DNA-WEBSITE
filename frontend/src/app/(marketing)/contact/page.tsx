import type { Metadata } from 'next';
import { Lock } from 'lucide-react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ContactDetailsPanel } from '@/components/sections/contact/ContactDetailsPanel';
import { ContactEnquiryForm } from '@/components/sections/contact/ContactEnquiryForm';
import {
  Container,
  Eyebrow,
  Heading,
  PageHero,
  Section,
  SectionHeader,
  Text,
} from '@/components/ui';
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
  const { hero, introduction, faqs } = contactPageContent;
  const serviceOptions = getAllServices().map((service) => ({
    slug: service.slug,
    title: service.title,
  }));
  const faqJsonLd = buildFaqJsonLd(faqs);

  const contactAside = (
    <div className="rounded-2xl border border-white/15 bg-navy-elevated/90 p-6 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-cyan">
          Intake Readiness Checklist
        </span>
        <Lock className="h-4 w-4 text-cyan" />
      </div>
      <ul className="mt-4 space-y-2.5 text-xs text-slate-200">
        {[
          'Specify claim line & required verification discipline',
          'Mention target city or regional jurisdiction',
          'Omit sensitive patient / claimant PII at initial scoping',
        ].map((step) => (
          <li key={step} className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
            {step}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Contact Hero */}
      <PageHero
        breadcrumbs={[{ label: 'Contact' }]}
        eyebrow={hero.eyebrow}
        eyebrowIcon={<Lock className="h-3.5 w-3.5" />}
        title={hero.headline}
        description={hero.subtitle}
        aside={contactAside}
      />

      {/* 2. Contact Introduction, Company Details & Business Enquiry Form */}
      <Section tone="light" spacing="default">
        <Container>
          <SectionHeader
            eyebrow={introduction.eyebrow}
            title={introduction.title}
            description={introduction.description}
          />

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <ContactDetailsPanel />
            </div>
            <div className="lg:col-span-7">
              <ContactEnquiryForm serviceOptions={serviceOptions} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Contact FAQ */}
      <Section id="contact-faq" tone="white" spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 lg:col-span-5">
              <Eyebrow>Contact FAQ</Eyebrow>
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
