export interface CoreServiceItem {
  id: string;
  slug: string;
  category: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface SpecializedHighlight {
  id: 'medical' | 'hospital' | 'motor' | 'death';
  eyebrow: string;
  title: string;
  summary: string;
  verificationPoints: string[];
  outcomeFocus: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface DifferentiatorItem {
  title: string;
  description: string;
}

export interface IndustryItem {
  title: string;
  description: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const agencyOverview = {
  eyebrow: 'About the Agency',
  title: 'Independent Fact-Finding Built for Claims Teams & Legal Counsel',
  lead: 'We conduct objective field investigations, institutional verifications, and evidentiary documentation to help insurers and corporate risk teams resolve claims on verified facts.',
  body: 'Every assignment is executed under strict confidentiality and statutory compliance. Rather than relying on desk assumptions, our field investigators corroborate medical records, hospital admissions, accident scenes, witness accounts, and statutory filings firsthand—delivering structured, clear findings ready for claims review or litigation defense.',
  principles: [
    'Strict neutrality with zero contingency bias',
    'Lawful field protocols and documented chain of custody',
    'Clear chronological reporting tailored to SIU and legal teams',
  ],
};

export const mainServices: CoreServiceItem[] = [
  {
    id: 'medical-claim-investigation',
    slug: 'medical-claim-investigation',
    category: 'Health & Accident',
    title: 'Medical Claim Investigation',
    summary:
      'Independent field verification of treatment timelines, diagnostic consistency, pharmacy billing, and pre-existing condition disclosures.',
    deliverables: [
      'Claimant and treating-physician factual verification',
      'Diagnostic report and prescription corroboration',
      'Pre-policy medical history cross-checks',
    ],
  },
  {
    id: 'hospital-verification',
    slug: 'hospital-verification',
    category: 'Provider Audits',
    title: 'Hospital & Facility Verification',
    summary:
      'On-site institutional checks to confirm hospital infrastructure, active registration, inpatient admission logs, and billing authenticity.',
    deliverables: [
      'Physical facility and bed-capacity inspection',
      'IPD/OPD register and discharge summary verification',
      'Tariff alignment and itemized bill auditing',
    ],
  },
  {
    id: 'motor-claim-investigation',
    slug: 'motor-claim-investigation',
    category: 'Motor & Casualty',
    title: 'Motor Claim Investigation',
    summary:
      'Scene reconstruction, driver and occupant verification, police record corroboration, and loss-circumstance validation for own-damage and third-party claims.',
    deliverables: [
      'Accident site canvassing and impact plausibility review',
      'Driver identity, license, and policy-inception checks',
      'Witness statements and repair-estimate corroboration',
    ],
  },
  {
    id: 'death-claim-investigation',
    slug: 'death-claim-investigation',
    category: 'Life & Personal Accident',
    title: 'Death Claim Investigation',
    summary:
      'Respectful, thorough verification of cause of death, municipal and hospital records, nominee identity, and material non-disclosure indicators.',
    deliverables: [
      'Hospital, post-mortem, and municipal registry verification',
      'Discreet neighborhood and employer fact-finding',
      'Beneficiary, occupation, and prior-ailment corroboration',
    ],
  },
  {
    id: 'siu-fraud-support',
    slug: 'siu-fraud-support',
    category: 'SIU & Special Risks',
    title: 'Suspected Fraud & SIU Field Support',
    summary:
      'Targeted field inquiries into staged incidents, syndicated claimant networks, inflated losses, and fabricated supporting documentation.',
    deliverables: [
      'Pattern and multi-claimant linkage inquiries',
      'Recorded statement support and timeline reconstruction',
      'Evidentiary exhibits organized for formal review',
    ],
  },
  {
    id: 'background-asset-checks',
    slug: 'background-asset-checks',
    category: 'Subrogation & Intelligence',
    title: 'Background & Asset Verification',
    summary:
      'Lawful public-record, corporate registry, and recoverability intelligence supporting subrogation strategy and reserve accuracy.',
    deliverables: [
      'Corporate entity and beneficial linkage mapping',
      'Prior litigation and public filing verification',
      'Subrogation and recovery feasibility briefs',
    ],
  },
];

export const specializedHighlights: SpecializedHighlight[] = [
  {
    id: 'medical',
    eyebrow: 'Medical Claim Investigation',
    title: 'Corroborating Clinical Claims Against Primary Evidence',
    summary:
      'High-value health and personal accident claims require verification beyond scanned attachments. We validate clinical timelines directly with source institutions and field contacts.',
    verificationPoints: [
      'Cross-verification of lab diagnostics, imaging dates, and consultation notes',
      'Validation of pharmacy invoices, implant stickers, and consumable billing',
      'Discreet claimant interviews regarding onset, employment, and prior care',
    ],
    outcomeFocus: 'Separates genuine acute treatment from fabricated, altered, or pre-existing claims.',
  },
  {
    id: 'hospital',
    eyebrow: 'Hospital Verification',
    title: 'On-Site Facility, Admission & Billing Authentication',
    summary:
      'Suspicious provider networks and overstated inpatient stays undermine claims integrity. Our investigators conduct direct physical inspections and record audits at treating facilities.',
    verificationPoints: [
      'Verification of hospital existence, signage, OT/ICU setup, and staffing',
      'Inspection of indoor case papers, nursing charts, and admission/discharge logs',
      'Authentication of treating doctor credentials and registration numbers',
    ],
    outcomeFocus: 'Protects health insurers and TPAs against phantom admissions and inflated tariffs.',
  },
  {
    id: 'motor',
    eyebrow: 'Motor Claim Investigation',
    title: 'Reconstructing Incidents & Validating Liability Facts',
    summary:
      'From driver-switch allegations and late-reported collisions to commercial fleet losses, we establish the physical and documentary facts surrounding every motor claim.',
    verificationPoints: [
      'Accident spot inspection, route timing, and CCTV/witness canvassing',
      'Verification of driver at the wheel, license validity, and permit status',
      'Cross-checking garage repair records against pre-existing or staged damage',
    ],
    outcomeFocus: 'Equips OD and TP claims handlers with clear, defensible liability assessments.',
  },
  {
    id: 'death',
    eyebrow: 'Death Claim Investigation',
    title: 'Sensitive, Rigorous Verification for Life & PA Claims',
    summary:
      'Early-duration life and accidental death claims demand both empathy and meticulous factual rigor. We verify statutory records and pre-policy disclosures discreetly.',
    verificationPoints: [
      'Verification of death certificates, cremation/burial, and municipal entries',
      'Corroboration of police FIR, inquest, and post-mortem reports where applicable',
      'Discreet verification of occupation, income profile, and medical history',
    ],
    outcomeFocus: 'Enables swift settlement of valid claims while documenting material non-disclosure.',
  },
];

export const investigationProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Referral Intake & Scope Definition',
    description:
      'Claims teams share policy context, red-flag triggers, and jurisdictional scope through confidential intake.',
  },
  {
    step: '02',
    title: 'Field & Institutional Verification',
    description:
      'Licensed investigators conduct site inspections, hospital or registry checks, and lawful witness interviews.',
  },
  {
    step: '03',
    title: 'Multi-Source Corroboration',
    description:
      'Field observations are cross-checked against statutory filings, timelines, photographs, and primary records.',
  },
  {
    step: '04',
    title: 'Evidentiary Dossier Delivery',
    description:
      'We deliver an objective, chronological report with exhibits organized for claims adjudication or legal counsel.',
  },
];

export const whyChooseUs: DifferentiatorItem[] = [
  {
    title: 'Strictly Objective Findings',
    description:
      'We report verifiable facts—confirming legitimate claims as readily as uncovering misrepresentation.',
  },
  {
    title: 'Primary-Source Field Verification',
    description:
      'Every conclusion is anchored in physical visits, direct record checks, and documented witness accounts.',
  },
  {
    title: 'Statutory & Privacy Discipline',
    description:
      'Investigations strictly follow applicable legal frameworks, licensing rules, and non-intrusive conduct.',
  },
  {
    title: 'Confidential Handling',
    description:
      'Sensitive claim files, medical details, and corporate directives remain protected under strict access discipline.',
  },
  {
    title: 'Litigation-Ready Structure',
    description:
      'Reports are written clearly with dates, source attribution, and exhibits suitable for SIU and legal review.',
  },
  {
    title: 'Consistent Turnaround Standards',
    description:
      'Structured milestone tracking keeps claims adjusters informed from initial assignment through final dossier.',
  },
];

export const industriesServed: IndustryItem[] = [
  {
    title: 'Health & General Insurance Carriers',
    description: 'Field verification across retail health, motor OD/TP, property, and casualty lines.',
  },
  {
    title: 'Life Insurance Providers',
    description: 'Early-claim, accidental death, and material non-disclosure investigations handled with discretion.',
  },
  {
    title: 'Third-Party Administrators (TPAs)',
    description: 'Hospital empanelment checks, cashless pre-authorization audits, and reimbursement reviews.',
  },
  {
    title: 'Special Investigation Units (SIU)',
    description: 'Focused field intelligence for suspected fraud rings, staged losses, and complex red-flag files.',
  },
  {
    title: 'Corporate Self-Insured Risk Teams',
    description: 'Independent verification for fleet, workplace injury, and commercial liability exposures.',
  },
  {
    title: 'Insurance Defense & Legal Counsel',
    description: 'Witness canvassing, factual corroboration, and admissible evidentiary documentation for disputes.',
  },
];

export const homepageFaqs: FaqEntry[] = [
  {
    question: 'What types of insurance claims do you investigate?',
    answer:
      'We investigate medical and health claims, hospital provider authenticity, motor own-damage and third-party claims, life and personal accident death claims, and suspected SIU fraud cases.',
  },
  {
    question: 'How do you maintain confidentiality and legal compliance?',
    answer:
      'All assignments operate under strict confidentiality protocols, applicable statutory privacy rules, and lawful verification methods with documented chain-of-custody records.',
  },
  {
    question: 'What is included in a final investigation report?',
    answer:
      'Each dossier includes an executive summary of verified facts, a chronological timeline, source-attributed findings from field or institutional checks, and supporting photographic or documentary exhibits.',
  },
  {
    question: 'Do you support both confirming valid claims and identifying discrepancies?',
    answer:
      'Yes. Our mandate is strictly objective fact-finding. When field verification confirms a claim is genuine, our report supports prompt settlement; when discrepancies exist, they are documented clearly.',
  },
  {
    question: 'How can an insurer, TPA, or law firm initiate an assignment?',
    answer:
      'You can submit an overview of the claim type, jurisdiction, and verification objectives through our Confidential Inquiry form, and our investigative leadership will respond to scope the assignment.',
  },
];
