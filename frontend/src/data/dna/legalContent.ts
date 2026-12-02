export interface LegalSectionItem {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const privacyPolicyContent = {
  eyebrow: 'Legal & Data Protection',
  title: 'Privacy Policy',
  summary:
    'How this public website collects, handles, protects, and retains business enquiry data for our Claim Investigation Agency.',
  effectiveDate: 'Effective: 2026',
  reviewNotice:
    'Note: This policy template should be reviewed by qualified legal counsel for your agency’s actual operational practices and applicable local data protection laws prior to publication.',
  sections: [
    {
      id: 'information-collected',
      heading: '1. Information Collected',
      paragraphs: [
        'When you interact with this public website or submit a business enquiry through our Contact Us form, we collect only the business contact and scoping details you provide:',
      ],
      bullets: [
        'Full name and organisation name',
        'Work email address and contact phone number',
        'Investigation service selected and city or jurisdiction',
        'Enquiry message summary and privacy consent acknowledgment',
        'Basic technical request metadata (such as IP address for security rate limiting and server error logs)',
      ],
    },
    {
      id: 'how-information-is-used',
      heading: '2. How Information Is Used',
      paragraphs: ['Information submitted through this website is used strictly to:'],
      bullets: [
        'Evaluate conflict-of-interest clearance and client authorisation eligibility',
        'Respond to your service enquiry or assignment scoping request',
        'Generate an internal enquiry reference number and track initial business correspondence',
        'Protect the platform against automated spam, abuse, and security threats',
      ],
    },
    {
      id: 'enquiry-data-handling',
      heading: '3. Enquiry Data Handling',
      paragraphs: [
        'This public website is designed strictly for initial business contact and is not a case management portal or medical record upload tool. Visitors are asked not to include sensitive medical records, diagnostic attachments, policy numbers, or private claimant identifiers in the web form.',
        'Submitted enquiry payloads are validated, sanitized, stored in an access-restricted database, and routed to the agency’s designated intake notification address.',
      ],
    },
    {
      id: 'confidentiality',
      heading: '4. Confidentiality',
      paragraphs: [
        'Access to stored business enquiries is restricted to authorised personnel responsible for intake review and system administration. We do not sell, rent, or trade enquiry contact details to third parties for marketing or promotional purposes.',
        'Where formal claim verification proceeds offline under written client mandate, additional confidentiality obligations are governed by the executed client engagement agreement.',
      ],
    },
    {
      id: 'data-retention',
      heading: '5. Data Retention',
      paragraphs: [
        'Business enquiry records are retained only for as long as reasonably necessary to respond to your request, maintain an audit trail of intake correspondence, or satisfy applicable statutory, regulatory, and legal compliance obligations.',
      ],
    },
    {
      id: 'third-party-services',
      heading: '6. Third-Party Services',
      paragraphs: [
        'This website relies only on essential infrastructure providers—such as cloud application hosting, managed PostgreSQL database hosting, and configured SMTP email delivery—to operate the enquiry service. We do not embed third-party behavioural advertising networks or cross-site tracking pixels.',
      ],
    },
    {
      id: 'user-rights',
      heading: '7. User Rights',
      paragraphs: [
        'Subject to applicable data protection laws, you may request access to, correction of, or deletion of business contact details you submitted through this website, or withdraw consent for follow-up correspondence.',
      ],
    },
    {
      id: 'contact-information',
      heading: '8. Contact Information',
      paragraphs: [
        'For privacy enquiries or data access/deletion requests, please contact our intake desk using the Contact Us page or the configured placeholder channels below (replace with your live details before launch):',
      ],
      bullets: [
        'Email (Placeholder): enquiries@agency-domain.example',
        'Phone (Placeholder): +91 (000) 000-0000',
        'Office Address (Placeholder): Suite / Floor, Corporate Business Centre, City, PIN Code',
      ],
    },
  ] satisfies LegalSectionItem[],
};

export const termsConditionsContent = {
  eyebrow: 'Website Governance',
  title: 'Terms & Conditions',
  summary:
    'Terms governing informational use of this public Claim Investigation Agency website, enquiry submissions, confidentiality limits, and liability boundaries.',
  effectiveDate: 'Effective: 2026',
  reviewNotice:
    'Note: These Terms & Conditions should be reviewed by qualified legal counsel to align with your agency’s actual operating terms and governing jurisdiction before publication.',
  sections: [
    {
      id: 'website-use',
      heading: '1. Website Use',
      paragraphs: [
        'By accessing this public website, you agree to use it strictly for lawful business informational and enquiry purposes. You may not attempt unauthorized access to backend systems, circumvent rate limits, transmit malicious payloads, or scrape site content for automated redistribution.',
      ],
    },
    {
      id: 'service-descriptions',
      heading: '2. Service Descriptions',
      paragraphs: [
        'Descriptions of Medical Claim Investigation, Hospital Verification, Motor Claim Investigation, Accident Investigation, Death Claim Investigation, Field Investigation, Address Verification, Employment Verification, and Document Verification are provided for general informational overview only.',
        'Actual investigation scope, permitted verification methods, and deliverables are defined separately in writing after verifying client authorisation and statutory compliance. We do not guarantee specific claim outcomes, fraud detection results, or claim approval/rejection decisions.',
      ],
    },
    {
      id: 'enquiry-terms',
      heading: '3. Enquiry Terms',
      paragraphs: [
        'Submitting a business enquiry through the Contact Us page does not create a binding client-agency contract or obligate the agency to accept an assignment. All referrals remain subject to conflict-of-interest screening, verification of organisational authority, and mutual written agreement.',
      ],
    },
    {
      id: 'confidentiality-limitations',
      heading: '4. Confidentiality Limitations',
      paragraphs: [
        'While reasonable administrative and technical safeguards protect initial web enquiries, public website forms should not be used to transmit protected medical records, privileged legal files, or sensitive personal claimant documents.',
        'Submitting unsolicited confidential claim materials before formal engagement does not establish formal client confidentiality privilege or create fiduciary duties.',
      ],
    },
    {
      id: 'accuracy-of-submitted-information',
      heading: '5. Accuracy of Submitted Information',
      paragraphs: [
        'Users submitting enquiries represent that the contact details, organisation identity, and jurisdictional scope provided are accurate and submitted with legitimate business authority. We reserve the right to decline or disregard enquiries containing false, misleading, or incomplete representations.',
      ],
    },
    {
      id: 'limitation-of-liability',
      heading: '6. Limitation of Liability',
      paragraphs: [
        'This public website and its informational content are provided on an "as-is" and "as-available" basis without warranties of uninterrupted availability. To the fullest extent permitted by applicable law, the agency disclaims liability for indirect, incidental, or consequential damages arising from informational use of this website or temporary service unavailability.',
      ],
    },
    {
      id: 'intellectual-property',
      heading: '7. Intellectual Property',
      paragraphs: [
        'All original copy, layout architecture, brand marks, visual assets, and custom code published on this website belong to the agency or its licensors and may not be copied, modified, or republished for commercial use without prior written permission.',
      ],
    },
    {
      id: 'contact-details',
      heading: '8. Contact Details',
      paragraphs: [
        'Questions regarding these Terms & Conditions may be directed to our administrative desk via the Contact Us page or the configured placeholder channels below (replace with verified company details before publication):',
      ],
      bullets: [
        'Email (Placeholder): enquiries@agency-domain.example',
        'Phone (Placeholder): +91 (000) 000-0000',
        'Office Address (Placeholder): Suite / Floor, Corporate Business Centre, City, PIN Code',
      ],
    },
  ] satisfies LegalSectionItem[],
};
