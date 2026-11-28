export interface ProcessTimelineStep {
  step: string;
  phase: 'Intake & Authorization' | 'Field & Fact Verification' | 'Review & Reporting';
  title: string;
  description: string;
  controlNote: string;
}

export interface IndustrySectorItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  summary: string;
  practiceDetail: string;
}

export interface IndustryRequirementItem {
  sector: string;
  authorisationBasis: string;
  typicalScope: string;
  reportFocus: string;
  recommendedServiceSlug: string;
  recommendedServiceLabel: string;
}

export interface ProcessFaqItem {
  question: string;
  answer: string;
}

export const investigationTimelineSteps: ProcessTimelineStep[] = [
  {
    step: '01',
    phase: 'Intake & Authorization',
    title: 'Enquiry Received',
    description:
      'An authorised client submits a confidential referral outlining the claim type, jurisdiction, and verification need.',
    controlNote: 'Logged under restricted intake access.',
  },
  {
    step: '02',
    phase: 'Intake & Authorization',
    title: 'Initial Case Understanding',
    description:
      'Our team reviews the background context, key timelines, and specific factual questions raised by the referring file.',
    controlNote: 'Clarifies exact verification objectives.',
  },
  {
    step: '03',
    phase: 'Intake & Authorization',
    title: 'Scope and Authorisation Review',
    description:
      'We confirm conflict-of-interest clearance, lawful scope boundaries, and any required written permissions or consents.',
    controlNote: 'Ensures compliant, authorised mandate.',
  },
  {
    step: '04',
    phase: 'Field & Fact Verification',
    title: 'Investigation Planning',
    description:
      'A structured verification plan assigns field tasks, institutional check sequences, and geographic coordination.',
    controlNote: 'Defines clear primary-source checkpoints.',
  },
  {
    step: '05',
    phase: 'Field & Fact Verification',
    title: 'Field or Document Verification',
    description:
      'Investigators conduct on-site visits, premises inspections, authorised institutional checks, or primary record authentication.',
    controlNote: 'Executed respectfully and discreetly.',
  },
  {
    step: '06',
    phase: 'Field & Fact Verification',
    title: 'Evidence Collection Where Lawful',
    description:
      'Time-stamped photographs, voluntary witness statements, and verified record confirmations are gathered strictly within legal limits.',
    controlNote: 'Maintains documented chain of custody.',
  },
  {
    step: '07',
    phase: 'Review & Reporting',
    title: 'Findings Review',
    description:
      'Collected observations are cross-checked internally against submitted claim records to verify consistency and source attribution.',
    controlNote: 'Separates verified facts from assumptions.',
  },
  {
    step: '08',
    phase: 'Review & Reporting',
    title: 'Objective Report Preparation',
    description:
      'Findings are compiled into a neutral, chronological dossier with clear exhibits and balanced, non-argumentative language.',
    controlNote: 'Formatted for claims and legal review.',
  },
  {
    step: '09',
    phase: 'Review & Reporting',
    title: 'Report Delivery to Authorised Client',
    description:
      'The completed dossier and supporting exhibits are delivered securely and exclusively to the designated authorised recipient.',
    controlNote: 'Controlled handover and retention discipline.',
  },
];

export const industriesWeServe: IndustrySectorItem[] = [
  {
    id: 'insurance-companies',
    title: 'Insurance Companies',
    subtitle: 'Health, Life, Motor & General Lines',
    description:
      'Independent field verification, hospital and medical corroboration, motor incident checks, and life claim inquiries supporting accurate claims adjudication.',
    focusAreas: [
      'Retail & group health claim verification',
      'Motor OD & third-party field inquiries',
      'Early-duration life & PA claim checks',
    ],
    imageSrc: '/images/industry-insurance.jpg',
    imageAlt: 'Modern insurance headquarters representing institutional claim verification',
  },
  {
    id: 'insurance-intermediaries',
    title: 'Insurance Intermediaries',
    subtitle: 'Brokers, Managing General Agents & Coverholders',
    description:
      'Targeted factual checks assisting licensed intermediaries in validating claim circumstances, supporting documentation, and location facts prior to escalation.',
    focusAreas: [
      'Pre-referral claim circumstance checks',
      'Document & address authenticity support',
      'Neutral fact summaries for carrier review',
    ],
    imageSrc: '/images/hero-investigation.jpg',
    imageAlt: 'Architectural corporate glass interior representing insurance intermediary support',
  },
  {
    id: 'third-party-administrators',
    title: 'Third Party Administrators',
    subtitle: 'Health Claims & Cashless Network Desks',
    description:
      'On-site hospital infrastructure verification, authorised inpatient admission checks, and itemized billing corroboration tailored to TPA workflows.',
    focusAreas: [
      'Hospital premises & capability verification',
      'Authorised IPD/OPD admission checks',
      'Medical invoice & pharmacy corroboration',
    ],
    imageSrc: '/images/about-agency.jpg',
    imageAlt: 'Analytical claims dossier review workspace supporting third party administrators',
  },
  {
    id: 'corporate-organisations',
    title: 'Corporate Organisations',
    subtitle: 'Self-Insured Risk, Fleet & HR Compliance',
    description:
      'Discreet field, employment, address, and incident verifications helping corporate risk and compliance teams resolve internal or third-party claims on verified facts.',
    focusAreas: [
      'Commercial fleet & transit incident inquiries',
      'Authorised employment & absence checks',
      'Physical vendor & address verification',
    ],
    imageSrc: '/images/industry-corporate.jpg',
    imageAlt: 'Executive corporate boardroom representing enterprise risk governance',
  },
  {
    id: 'authorised-institutions',
    title: 'Other Authorised Institutions',
    subtitle: 'Legal Counsel, Funds & Public Risk Bodies',
    description:
      'Structured witness canvassing, statutory document authentication, and objective evidentiary briefs prepared for authorised legal and institutional reviewers.',
    focusAreas: [
      'Non-party witness & spot canvassing',
      'Statutory & municipal record authentication',
      'Source-attributed evidentiary dossiers',
    ],
    imageSrc: '/images/about-approach.jpg',
    imageAlt: 'Structured briefing table representing legal and authorised institutional review',
  },
];

export const whyChooseUsPillars: WhyChooseUsItem[] = [
  {
    id: 'professional-approach',
    title: 'Professional Approach',
    summary:
      'Every field visit and institutional contact is conducted with courtesy, restraint, and disciplined corporate conduct.',
    practiceDetail:
      'Investigators represent assignments professionally without confrontation, deceptive pretexts, or unnecessary disruption.',
  },
  {
    id: 'confidential-handling',
    title: 'Confidential Handling',
    summary:
      'Sensitive medical, financial, and claim details are safeguarded through strict need-to-know access controls.',
    practiceDetail:
      'Referral records, exhibits, and final reports are shared exclusively with designated authorised client contacts.',
  },
  {
    id: 'structured-process',
    title: 'Structured Process',
    summary:
      'A transparent nine-stage workflow guides each referral from initial authorisation review through final delivery.',
    practiceDetail:
      'Standardized milestones keep verification scope clear and traceable across every file.',
  },
  {
    id: 'objective-reporting',
    title: 'Objective Reporting',
    summary:
      'Findings are presented neutrally—substantiating valid claims as readily as documenting material discrepancies.',
    practiceDetail:
      'Reports avoid speculation, separating primary verified records from witness statements and open items.',
  },
  {
    id: 'attention-to-detail',
    title: 'Attention to Detail',
    summary:
      'Dates, timestamps, institutional identifiers, and physical observations are cross-checked at primary sources.',
    practiceDetail:
      'Internal quality review checks consistency across narratives, exhibits, and referral questions before release.',
  },
  {
    id: 'responsible-verification',
    title: 'Responsible Verification Practices',
    summary:
      'All medical, employment, and personal record checks strictly respect statutory boundaries and valid permissions.',
    practiceDetail:
      'We never claim or attempt unauthorized access to confidential records outside lawful, authorised channels.',
  },
];

export const processFaqs: ProcessFaqItem[] = [
  {
    question: 'What happens during the scope and authorisation review stage?',
    answer:
      'Before field deployment, we verify conflict-of-interest clearance, confirm the exact factual questions requested by the client, and ensure any required written permissions or policy authorisations are in place.',
  },
  {
    question: 'How is evidence gathered during field or document verification?',
    answer:
      'Investigators conduct site visits, institutional checks, and voluntary witness interviews strictly within statutory boundaries. Photographs, observations, and record confirmations are logged with clear dates and context.',
  },
  {
    question: 'Who receives the completed investigation report?',
    answer:
      'Reports and supporting exhibits are delivered exclusively to the designated authorised client contact who initiated and holds mandate authority for the assignment.',
  },
  {
    question: 'What if field checks confirm that the claim is completely genuine?',
    answer:
      'Our findings review and report preparation remain strictly neutral. Confirmed facts supporting the claim are documented clearly so the client can proceed with prompt claim settlement.',
  },
];

export const industrySpecificRequirements: IndustryRequirementItem[] = [
  {
    sector: 'Health Insurers & TPAs',
    authorisationBasis:
      'Valid claim referral mandate and applicable policyholder/patient consent for institutional verification.',
    typicalScope:
      'Hospital premises inspection, authorised IPD/OPD register checks, discharge documentation, and itemized billing corroboration.',
    reportFocus:
      'Clear reconciliation of claimed clinical timelines, treating facility infrastructure, and billed tariff variances.',
    recommendedServiceSlug: '/services/hospital-verification',
    recommendedServiceLabel: 'Hospital Verification',
  },
  {
    sector: 'Life & Personal Accident Insurers',
    authorisationBasis:
      'Authorised early-claim or accidental death referral with policy and statutory filing references.',
    typicalScope:
      'Municipal death record confirmation, authorised medical history verification, and respectful circumstance corroboration.',
    reportFocus:
      'Sensitive, primary-source confirmation of statutory certificates, medical records, and occupation or incident timelines.',
    recommendedServiceSlug: '/services/death-claim-investigation',
    recommendedServiceLabel: 'Death Claim Investigation',
  },
  {
    sector: 'Motor & General Insurance Carriers',
    authorisationBasis:
      'Insurer or surveyor referral referencing policy inception, incident notice, and workshop location.',
    typicalScope:
      'Accident corridor inspection, vehicle damage correlation, driver identity and license verification, and witness canvassing.',
    reportFocus:
      'Objective alignment between physical damage, route/timing plausibility, and verified vehicle/driver records.',
    recommendedServiceSlug: '/services/motor-claim-investigation',
    recommendedServiceLabel: 'Motor Claim Investigation',
  },
  {
    sector: 'Intermediaries, Corporations & Authorised Institutions',
    authorisationBasis:
      'Written corporate or institutional authorisation defining permitted premises, employment, or document checks.',
    typicalScope:
      'Physical address occupancy checks, authorised employment tenure confirmation, and issuing-office document authentication.',
    reportFocus:
      'Concise, source-attributed provenance logs built for compliance review, underwriting integrity, or legal counsel.',
    recommendedServiceSlug: '/services/document-verification',
    recommendedServiceLabel: 'Document Verification',
  },
];
