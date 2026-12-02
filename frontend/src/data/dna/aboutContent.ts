export interface CoreValueItem {
  title: string;
  description: string;
}

export interface StandardItem {
  code: string;
  title: string;
  description: string;
}

export interface GovernanceCommitment {
  title: string;
  detail: string;
}

/**
 * Centralized, editable company profile content for the About Us page.
 * Update agency copy, mission, vision, values, and standards here without touching layout components.
 */
export const aboutProfileContent = {
  hero: {
    eyebrow: 'About the Agency',
    headline: 'Independent Claim Verification Built on Factual Precision.',
    subtitle:
      'We serve insurance carriers, third-party administrators, corporate risk teams, and defense counsel with lawful field investigations and objective evidentiary reporting.',
  },
  introduction: {
    eyebrow: 'Agency Introduction',
    title: 'An Independent Investigative Partner for Complex Claims',
    lead: 'Our agency focuses exclusively on objective insurance claim investigation and primary-source verification across medical, hospital, motor, and life claim lines.',
    paragraphs: [
      'Claims decisions carry significant financial and legal consequences for insurers, policyholders, and corporate risk holders alike. Desk-only document reviews often leave critical factual questions unanswered when supporting records appear inconsistent or incomplete.',
      'We bridge that evidentiary gap through disciplined field inquiries, on-site institutional verifications, and respectful witness interviews—delivering clear, source-attributed findings that help claims teams act with confidence.',
    ],
    highlights: [
      'Dedicated focus on insurance & corporate claim verification',
      'Direct field and institutional corroboration',
      'Neutral fact-finding free from contingency incentives',
    ],
  },
  mission: {
    eyebrow: 'Our Mission',
    title: 'Establish Verifiable Truth on Every Assignment',
    statement:
      'To provide insurers, TPAs, and legal teams with accurate, lawfully gathered, and timely field evidence—supporting prompt settlement of legitimate claims while exposing misrepresentation through objective documentation.',
  },
  vision: {
    eyebrow: 'Our Vision',
    title: 'Set the Benchmark for Investigative Integrity',
    statement:
      'To be the trusted verification partner recognized across the claims ecosystem for factual rigor, discreet conduct, transparent reporting, and unwavering adherence to statutory and ethical standards.',
  },
  coreValues: [
    {
      title: 'Objectivity',
      description:
        'Every file is approached without preconceived conclusions; findings follow verified evidence wherever it leads.',
    },
    {
      title: 'Integrity',
      description:
        'We uphold strict honesty in source attribution, field notes, and reporting without embellishment or selective omission.',
    },
    {
      title: 'Discretion',
      description:
        'Sensitive medical, personal, and commercial inquiries are conducted respectfully, privately, and without unnecessary disruption.',
    },
    {
      title: 'Diligence',
      description:
        'We verify facts at primary sources—hospitals, accident corridors, statutory registries, and direct contacts—rather than relying on assumptions.',
    },
    {
      title: 'Statutory Respect',
      description:
        'Field operations and verification requests strictly remain within lawful boundaries and applicable privacy protections.',
    },
    {
      title: 'Clarity',
      description:
        'Complex timelines and multi-source observations are synthesized into structured, readable reports built for decisive review.',
    },
  ] satisfies CoreValueItem[],
  approach: {
    eyebrow: 'Professional Investigation Approach',
    title: 'Structured Field Execution From Scoping to Corroboration',
    lead: 'Consistent methodology ensures every claim referral receives disciplined attention regardless of claim complexity or jurisdiction.',
    steps: [
      {
        title: 'Targeted Trigger Analysis',
        description:
          'Each assignment starts by isolating specific factual questions, policy inception timelines, and documentary discrepancies requiring field verification.',
      },
      {
        title: 'On-Ground & Institutional Checks',
        description:
          'Investigators verify treating facilities, accident corridors, municipal registries, and relevant witnesses directly rather than relying on secondary summaries.',
      },
      {
        title: 'Cross-Source Validation',
        description:
          'Every statement, record date, and physical observation is cross-checked against independent corroborating sources before inclusion.',
      },
    ],
  },
  confidentiality: {
    eyebrow: 'Confidentiality & Information Handling',
    title: 'Responsible Stewardship of Sensitive Claim Information',
    summary:
      'Claim files frequently involve protected medical histories, financial records, and active legal disputes. Responsible information handling is embedded into every stage of our workflow.',
    commitments: [
      {
        title: 'Need-to-Know File Access',
        detail:
          'Assignment briefs and supporting exhibits are restricted strictly to personnel directly involved in executing and reviewing the inquiry.',
      },
      {
        title: 'Minimized Field Exposure',
        detail:
          'During third-party or institutional checks, investigators share only the minimum factual context legally required to authenticate records.',
      },
      {
        title: 'Controlled Evidence Retention',
        detail:
          'Photographs, field notes, and verification exhibits follow structured chain-of-custody logging and client retention directives.',
      },
      {
        title: 'Conflict-of-Interest Screening',
        detail:
          'Every new referral is screened prior to acceptance to preserve independence and prevent conflicting engagements.',
      },
    ] satisfies GovernanceCommitment[],
  },
  objectiveReporting: {
    eyebrow: 'Objective Reporting',
    title: 'Balanced, Source-Attributed Dossiers Built for Scrutiny',
    lead: 'An investigation report is only valuable if claims adjusters, SIU reviewers, and defense counsel can rely on every line under formal review.',
    points: [
      'Clear separation between directly verified facts, witness statements, and unresolved items',
      'Chronological event reconstruction supported by date-stamped exhibits and source references',
      'Neutral, non-argumentative language suitable for internal claim committees or legal proceedings',
      'Explicit confirmation when field checks substantiate the claimant’s documented account',
    ],
  },
  standards: [
    {
      code: 'STD-01',
      title: 'Primary-Source Attribution',
      description:
        'Facts are traced directly to named records, inspected premises, or documented contacts rather than unverified hearsay.',
    },
    {
      code: 'STD-02',
      title: 'Lawful Verification Conduct',
      description:
        'Investigators never impersonate public officials, use deceptive pretexts prohibited by law, or breach privacy boundaries.',
    },
    {
      code: 'STD-03',
      title: 'Documented Chain of Custody',
      description:
        'Collected photographs, copies, and field observations carry clear timestamps, location context, and handling records.',
    },
    {
      code: 'STD-04',
      title: 'Quality Review Before Delivery',
      description:
        'Every completed report undergoes internal editorial and consistency review against original referral instructions.',
    },
  ] satisfies StandardItem[],
  cta: {
    eyebrow: 'Partner With Our Team',
    title: 'Discuss an Assignment or Verification Requirement',
    description:
      'Connect with our investigative leadership to discuss coverage scope, turnaround expectations, or confidential claim referrals.',
  },
};
