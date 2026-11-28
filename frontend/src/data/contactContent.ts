import type { FaqEntry } from '@/data/homepageContent';

/**
 * Editable company contact details and intake guidance for the Contact Us page.
 * Replace placeholder desk email/phone values with your live corporate channels before production deployment.
 */
export const contactPageContent = {
  hero: {
    eyebrow: 'Contact & Intake Desk',
    headline: 'Initiate a Confidential Verification Enquiry',
    subtitle:
      'Connect with our investigative leadership to discuss assignment scope, authorisation requirements, and jurisdiction coverage.',
  },
  details: {
    heading: 'Agency Intake Channels',
    description:
      'We work exclusively with insurance carriers, intermediaries, Third Party Administrators, corporate risk teams, and authorised institutions.',
    items: [
      {
        label: 'Enquiry Email',
        value: 'enquiries@agency-domain.example',
        note: 'For general assignment scoping and service enquiries.',
      },
      {
        label: 'Intake Desk Hours',
        value: 'Monday – Saturday · Business Hours',
        note: 'Structured review of new referrals within one business day.',
      },
      {
        label: 'Coverage Model',
        value: 'Regional & Multi-City Field Coordination',
        note: 'Specify the city or jurisdiction in your enquiry for scoping.',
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
        'Your submission is logged securely and routed to an investigative coordinator, who will reply via your work email or phone to confirm scope, authorisation requirements, and next steps.',
    },
  ] satisfies FaqEntry[],
};
