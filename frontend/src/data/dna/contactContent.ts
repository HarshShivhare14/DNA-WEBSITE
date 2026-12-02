import type { FaqEntry } from '@/data/dna/homepageContent';

/**
 * Editable company contact details and intake guidance for the Contact Us page.
 * Replace placeholder values with your live corporate channels before production deployment.
 * Set `actualOfficeAddress` to a verified street address only when you want a map placeholder rendered.
 */
export const contactPageContent = {
  hero: {
    eyebrow: 'Contact & Intake Desk',
    headline: 'Initiate a Confidential Verification Enquiry',
    subtitle:
      'Connect with our investigative leadership to discuss assignment scope, authorisation requirements, and jurisdiction coverage.',
  },
  introduction: {
    eyebrow: 'Contact Introduction',
    title: 'Direct Business Intake for Authorised Organisations',
    description:
      'Whether you require medical claim corroboration, hospital verification, motor or accident site enquiries, or document authentication, our intake desk coordinates assignments discreetly for insurers, intermediaries, TPAs, corporate teams, and authorised institutions.',
  },
  actualOfficeAddress: null as string | null,
  details: {
    heading: 'Company Contact Details',
    description:
      'Replace the placeholders below with your verified corporate contact channels prior to publication.',
    items: [
      {
        label: 'Office Address (Placeholder)',
        value: 'Suite / Floor, Corporate Business Centre, City, PIN Code',
        note: 'Primary administrative office placeholder — replace with registered office address.',
      },
      {
        label: 'Phone Number (Placeholder)',
        value: '+91 (000) 000-0000',
        note: 'Direct intake desk telephone placeholder during business hours.',
      },
      {
        label: 'Email Address (Placeholder)',
        value: 'enquiries@agency-domain.example',
        note: 'For general assignment scoping and authorised business enquiries.',
      },
      {
        label: 'Intake Desk Hours',
        value: 'Monday – Saturday · Business Hours',
        note: 'Structured review of new referrals within one business day.',
      },
    ],
  },
  dataMinimizationNotice: {
    title: 'Do Not Share Sensitive Records Here',
    body: 'Please do not include medical records, diagnostic attachments, policy numbers, identity document numbers, or private claimant details in this initial web enquiry. Once scope and proper authorisation are confirmed, secure transfer instructions are provided.',
  },
  faqs: [
    {
      question: 'What details should I include in an initial business enquiry?',
      answer:
        'Provide your organisation name, contact information, the service discipline required, the relevant city or jurisdiction, and a high-level summary of the verification objective without sensitive personal or medical data.',
    },
    {
      question: 'Should I paste claimant medical history or policy documents into the form?',
      answer:
        'No. Our public enquiry form is intended strictly for initial contact and scoping. Confidential records are only reviewed after scope, conflict clearance, and proper client authorisation are established.',
    },
    {
      question: 'Who can submit a verification enquiry?',
      answer:
        'Enquiries are accepted from insurance companies, licensed intermediaries, Third Party Administrators (TPAs), corporate risk and compliance departments, and authorised legal or institutional representatives.',
    },
    {
      question: 'What happens after I submit the enquiry form?',
      answer:
        'Your submission is logged with a unique reference number and routed to an investigative coordinator, who will reply via your work email or phone to confirm scope, authorisation requirements, and next steps.',
    },
  ] satisfies FaqEntry[],
};
