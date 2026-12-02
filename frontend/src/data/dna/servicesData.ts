import type { FaqEntry } from './homepageContent';

export type ServiceCategory =
  | 'Health & Life'
  | 'Motor & Field'
  | 'Verification & Records';

export type ServiceIconKey =
  | 'medical'
  | 'hospital'
  | 'motor'
  | 'accident'
  | 'death'
  | 'field'
  | 'address'
  | 'employment'
  | 'document';

export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
}

export interface ReportingStage {
  title: string;
  detail: string;
}

export interface ServiceDomainSpotlight {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface InvestigationServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  heroHeading: string;
  category: ServiceCategory;
  icon: ServiceIconKey;
  imageSrc: string;
  imageAlt: string;
  tagline: string;
  introduction: string;
  authorizationNotice: string;
  purpose: string[];
  scope: string[];
  methodology: MethodologyStep[];
  verificationPoints: string[];
  relevantDocuments: string[];
  domainSpotlight: ServiceDomainSpotlight;
  reportingProcess: ReportingStage[];
  faqs: FaqEntry[];
  relatedSlugs: string[];
}

export const investigationServices: InvestigationServiceDetail[] = [
  {
    slug: 'medical-claim-investigation',
    title: 'Medical Claim Investigation',
    shortTitle: 'Medical Claims',
    heroHeading: 'Authorised Medical Claim Verification Grounded in Primary Clinical Records',
    category: 'Health & Life',
    icon: 'medical',
    imageSrc: '/images/service-medical.jpg',
    imageAlt: 'Medical claim administration desk representing authorised clinical record verification',
    tagline:
      'Authorised, primary-source verification of patient identity, hospital admissions, IPD/OPD records, treatment timelines, discharge summaries, and medical billing.',
    introduction:
      'Medical and health insurance claims require careful factual corroboration when hospitalization timelines, billed procedures, or pre-existing medical disclosures raise questions. Working strictly within applicable privacy protections and valid client or claimant authorisations, our investigators verify submitted records directly with treating institutions and pharmacies.',
    authorizationNotice:
      'All patient identity, admission, IPD/OPD, and medical bill verifications are conducted strictly pursuant to valid policy consents, signed claimant authorisations, or lawful referral mandates—never through unauthorized access to confidential medical records.',
    purpose: [
      'Confirm that the billed clinical episode aligns with verified patient identity and documented admission dates.',
      'Identify billing inconsistencies, duplicate invoices, or undisclosed pre-existing conditions objectively.',
      'Support fair, informed claims review based on primary institutional records rather than assumptions.',
    ],
    scope: [
      'Authorised verification of individual, group health, and personal accident medical claims.',
      'Direct coordination with hospital billing desks, medical record departments, and pharmacies where permitted.',
      'Cross-referencing of submitted treatment timelines against policy inception details supplied by the referring insurer or TPA.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Authorisation & File Review',
        description:
          'Verify valid consent/authorisation documents, examine submitted bills and discharge summaries, and map factual triggers.',
      },
      {
        step: '02',
        title: 'Patient & Admission Confirmation',
        description:
          'Corroborate patient identity, residence context, and admission narrative through respectful, lawful contact.',
      },
      {
        step: '03',
        title: 'Authorised IPD/OPD & Clinical Checks',
        description:
          'Present valid authorisation to verify inpatient/outpatient registers, treatment details, and discharge documentation.',
      },
      {
        step: '04',
        title: 'Medical Bill & Exhibit Reconciliation',
        description:
          'Compare itemized hospital bills, pharmacy slips, and diagnostic reports against primary institutional records.',
      },
    ],
    verificationPoints: [
      'Authorised patient identity verification',
      'Hospital admission verification',
      'IPD and OPD record verification (under valid permission)',
      'Treatment details and clinical timeline consistency',
      'Discharge documentation authentication',
      'Medical bill verification against itemized tariffs',
      'Supporting document verification (lab reports, prescriptions, and pharmacy invoices)',
    ],
    relevantDocuments: [
      'Signed patient consent or policy authorisation mandate',
      'Hospital admission note and discharge summary',
      'Itemized inpatient/outpatient bills and payment receipts',
      'Diagnostic lab reports, imaging summaries, and pharmacy invoices',
      'Claimant statement and prior consultation records where authorised',
    ],
    domainSpotlight: {
      eyebrow: 'Clinical & Billing Integrity',
      title: 'Separating Primary Clinical Facts From Billing Discrepancies',
      description:
        'Desk review of scanned bills rarely reveals whether an inpatient stay or itemized pharmacy charge reflects primary hospital records. Authorised cross-checks confirm what occurred without breaching patient privacy.',
      highlights: [
        'Verifies alignment between admission/discharge timestamps and billed room/ICU days',
        'Checks batch/implant stickers and pharmacy invoices against treating facility records',
        'Documents confirmed genuine treatments clearly to support prompt claim settlement',
      ],
    },
    reportingProcess: [
      {
        title: 'Chronological Clinical Timeline',
        detail:
          'Maps policy inception, reported symptom onset, admission, treatment procedures, and discharge dates.',
      },
      {
        title: 'Source-Attributed Findings',
        detail:
          'States exactly which records and authorised contacts confirmed or raised variances on submitted items.',
      },
      {
        title: 'Billing Variance Schedule',
        detail:
          'Itemizes any differences between claimed bills, pharmacy receipts, and primary institutional billing records.',
      },
    ],
    faqs: [
      {
        question: 'How are confidential medical and IPD/OPD records accessed?',
        answer:
          'We never access or request confidential medical records without valid written authorisation, signed claimant consent, or lawful entitlement provided through the referring insurer or TPA.',
      },
      {
        question: 'Does a medical claim investigation guarantee fraud detection?',
        answer:
          'No. We conduct objective fact-finding. Where authorised records corroborate the claimed treatment, our report confirms those facts transparently to assist timely settlement.',
      },
      {
        question: 'Which billing documents are typically cross-checked?',
        answer:
          'Under valid authorisation, we cross-check final hospital bills, itemized breakups, pharmacy slips, diagnostic test dates, and discharge documentation.',
      },
    ],
    relatedSlugs: [
      'hospital-verification',
      'death-claim-investigation',
      'document-verification',
      'field-investigation',
    ],
  },
  {
    slug: 'hospital-verification',
    title: 'Hospital Verification',
    shortTitle: 'Hospital Verification',
    heroHeading: 'On-Site Hospital & Clinical Facility Verification for Network Integrity',
    category: 'Health & Life',
    icon: 'hospital',
    imageSrc: '/images/service-hospital.jpg',
    imageAlt: 'Modern glass hospital exterior representing on-site clinical facility verification',
    tagline:
      'Physical site verification of hospital existence, admission infrastructure, relevant records, and authorised provider credentials.',
    introduction:
      'Insurers and Third Party Administrators rely on accurate knowledge of whether a treating clinic or nursing home genuinely operates the infrastructure billed on claims. Our investigators conduct physical site inspections and authorised administrative checks to verify facility existence, bed setup, and record-keeping authenticity.',
    authorizationNotice:
      'Hospital record reviews are carried out strictly through authorised administrative desks and valid claim permissions, respecting patient privacy and institutional protocols.',
    purpose: [
      'Confirm the physical existence, active operations, and stated clinical setup of treating hospitals or nursing homes.',
      'Verify admission registers and administrative billing practices under valid claim authorisation.',
      'Support TPA empanelment audits and cashless/reimbursement risk reviews with direct site evidence.',
    ],
    scope: [
      'Physical site visits to hospitals, nursing homes, day-care centers, and diagnostic facilities.',
      'Documentation of active signage, bed count, ICU/OT availability, and publicly displayed statutory registrations.',
      'Authorised verification of indoor admission entries and treating practitioner registration details.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Facility Profile Review',
        description:
          'Examine facility address, stated specialty, registration references, and billed care categories.',
      },
      {
        step: '02',
        title: 'Physical Site Inspection',
        description:
          'Attend the premises to verify building existence, signage, reception operations, wards, ICU/OT setup, and pharmacy.',
      },
      {
        step: '03',
        title: 'Authorised Record & Credential Check',
        description:
          'Verify publicly listed registrations and confirm admission records or billing desk particulars under valid permission.',
      },
      {
        step: '04',
        title: 'Visual & Factual Compilation',
        description:
          'Compile date-stamped exterior/reception photographs and administrative observations into a clear facility report.',
      },
    ],
    verificationPoints: [
      'Hospital physical existence and active premises verification',
      'Admission information and IPD/OPD register availability',
      'Ward bed count, ICU, OT, and diagnostic setup observation',
      'Publicly verifiable facility registration and statutory licenses',
      'Treating physician availability and credential confirmation',
      'Authorised billing desk and in-house pharmacy verification',
    ],
    relevantDocuments: [
      'Facility registration certificate details (publicly displayed or provided)',
      'Claimant hospital admission and discharge summaries',
      'Itemized hospital tariff sheets and bill formats',
      'Treating physician registration numbers',
      'Authorisation letter for claim-specific record verification',
    ],
    domainSpotlight: {
      eyebrow: 'Infrastructure vs. Billed Care',
      title: 'Confirming Physical Clinical Capability on the Ground',
      description:
        'A facility billing for multi-day ICU care or specialized surgical procedures should visibly maintain corresponding infrastructure, staffing, and active administrative logs.',
      highlights: [
        'Documents actual bed strength, reception activity, and visible clinical departments',
        'Corroborates surrounding neighborhood familiarity with the hospital',
        'Identifies non-operational, shifted, or residential-only premises posing as hospitals',
      ],
    },
    reportingProcess: [
      {
        title: 'Facility Infrastructure Profile',
        detail:
          'Records verified premises status, bed capacity, active departments, and visible clinical setup.',
      },
      {
        title: 'Time-Stamped Site Exhibits',
        detail:
          'Includes clear exterior, signage, and neighborhood orientation photographs captured lawfully.',
      },
      {
        title: 'Administrative Verification Log',
        detail:
          'Summarizes authorised admission confirmations and any discrepancies against billed care levels.',
      },
    ],
    faqs: [
      {
        question: 'Can you verify a hospital prior to cashless empanelment as well as during a claim?',
        answer:
          'Yes. TPAs and health insurers commission both pre-empanelment physical facility checks and claim-specific hospital verification.',
      },
      {
        question: 'How do you verify hospital records without violating privacy laws?',
        answer:
          'Physical infrastructure checks observe publicly accessible facility areas and displayed registrations, while patient-specific admission records are checked only with valid claim authorisation.',
      },
      {
        question: 'What if a hospital has relocated or closed?',
        answer:
          'Our field investigators document the current premises status, interview building occupants or neighbors, and photograph the site with timestamps.',
      },
    ],
    relatedSlugs: [
      'medical-claim-investigation',
      'document-verification',
      'address-verification',
      'field-investigation',
    ],
  },
  {
    slug: 'motor-claim-investigation',
    title: 'Motor Claim Investigation',
    shortTitle: 'Motor Claims',
    heroHeading: 'Objective Motor Claim Verification Across Circumstances, Damage & Drivers',
    category: 'Motor & Field',
    icon: 'motor',
    imageSrc: '/images/service-motor.jpg',
    imageAlt: 'Clean automotive inspection bay representing motor claim verification',
    tagline:
      'Field verification of accident circumstances, vehicle damage consistency, driver details, available vehicle documentation, and witness information.',
    introduction:
      'Motor own-damage and third-party claims frequently require independent verification when late reporting, driver-switch questions, or pre-existing vehicle damage appear. Our investigators inspect workshops, accident corridors, driver credentials, and available documentation to establish clear facts.',
    authorizationNotice:
      'Workshop inspections, driver interviews, and vehicle record checks are conducted lawfully with client mandate and voluntary cooperation.',
    purpose: [
      'Verify whether reported accident circumstances match physical vehicle damage and timeline evidence.',
      'Confirm driver identity, driving license particulars, and available vehicle documentation.',
      'Provide motor OD and TP claims handlers with structured, neutral factual findings.',
    ],
    scope: [
      'Private car, two-wheeler, and commercial fleet motor claim inquiries.',
      'Workshop vehicle inspections paired with spot visits along reported accident routes.',
      'Verification of insured, named driver, and independent witness accounts.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Policy & Incident Brief Review',
        description:
          'Review policy inception timing, reported loss date, FIR/GD references, and surveyor notes.',
      },
      {
        step: '02',
        title: 'Workshop & Damage Inspection',
        description:
          'Inspect the vehicle at the repair garage to document damage zones, VIN/chassis details, and repair state.',
      },
      {
        step: '03',
        title: 'Driver & Document Verification',
        description:
          'Verify driver identity, driving license validity, registration certificate, and commercial permit details where available.',
      },
      {
        step: '04',
        title: 'Spot & Witness Corroboration',
        description:
          'Visit the reported incident site to review road layout and interview available independent witnesses.',
      },
    ],
    verificationPoints: [
      'Accident circumstances and timing plausibility',
      'Vehicle damage inspection and impact-angle consistency',
      'Driver details, identity, and driving license verification',
      'Available vehicle documentation (RC, permit, fitness, and toll/GPS logs where provided)',
      'Witness information and spot canvassing',
    ],
    relevantDocuments: [
      'Motor insurance policy and previous inspection photos (if available)',
      'Vehicle registration certificate (RC) and commercial permit/fitness records',
      'Driver’s license copy and driver/insured written statements',
      'Repair workshop estimate, job card, and towing/recovery receipts',
      'Police GD entry or FIR copy where reported',
    ],
    domainSpotlight: {
      eyebrow: 'Driver & Loss Corroboration',
      title: 'Validating Who Was Driving & How the Loss Occurred',
      description:
        'Delayed reporting or mismatched damage points often point to driver substitution or undisclosed prior incidents. On-ground workshop and route checks establish verifiable timelines.',
      highlights: [
        'Compares repair estimate parts against visible physical impact zones',
        'Corroborates route timing via toll, workshop entry, and local spot inquiries',
        'Documents driver identity and license particulars accurately',
      ],
    },
    reportingProcess: [
      {
        title: 'Circumstance & Damage Alignment',
        detail:
          'Correlates the reported collision narrative against observed vehicle damage and spot geometry.',
      },
      {
        title: 'Driver & Document Schedule',
        detail:
          'Summarizes verified driver identity, license status, and available vehicle documentation.',
      },
      {
        title: 'Workshop & Spot Exhibits',
        detail:
          'Organizes date-stamped vehicle, chassis, and scene photographs alongside witness notes.',
      },
    ],
    faqs: [
      {
        question: 'Do you work alongside motor loss assessors and surveyors?',
        answer:
          'Yes. While surveyors assess technical repair costs, our investigators focus on factual verification of incident circumstances, driver identity, documentation, and witnesses.',
      },
      {
        question: 'Can you investigate both own-damage and third-party motor claims?',
        answer:
          'Yes. We verify factual circumstances, vehicle documentation, and witness accounts across both own-damage and third-party liability referrals.',
      },
      {
        question: 'Do you guarantee claim repudiation on suspected motor claims?',
        answer:
          'No. We present verified facts objectively; claim adjudication decisions remain strictly with the insurer.',
      },
    ],
    relatedSlugs: [
      'accident-investigation',
      'field-investigation',
      'document-verification',
      'address-verification',
    ],
  },
  {
    slug: 'accident-investigation',
    title: 'Accident Investigation',
    shortTitle: 'Accident Investigation',
    heroHeading: 'Site Verification & Factual Reconstruction for Complex Accident Claims',
    category: 'Motor & Field',
    icon: 'accident',
    imageSrc: '/images/service-accident.jpg',
    imageAlt: 'Urban intersection infrastructure representing accident site inspection',
    tagline:
      'Structured verification of incident circumstances, available physical evidence, witness information, and accident site conditions.',
    introduction:
      'High-severity road, transit, workplace, and public-premises accidents frequently generate conflicting narratives or delayed filings. Our accident investigation service establishes what occurred on the ground through careful site inspection, official filing verification, and bystander canvassing.',
    authorizationNotice:
      'All scene inspections, statutory report checks, and witness inquiries respect public safety, privacy limits, and voluntary witness participation.',
    purpose: [
      'Establish an objective factual sequence of events at the reported accident site.',
      'Verify available physical evidence, emergency response timelines, and police/statutory filings.',
      'Identify independent eyewitnesses and potential third-party liability factors.',
    ],
    scope: [
      'Site verification for motor collisions, personal accident claims, transit losses, and premises liability.',
      'Corroboration of police FIRs, panchnama, inquest, and ambulance/hospital arrival timings.',
      'Independent bystander, shopkeeper, and security-staff canvassing near the scene.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Incident Coordinates & File Triage',
        description:
          'Review claim notice, reported date/time, coordinates, and submitted police or emergency documents.',
      },
      {
        step: '02',
        title: 'Physical Site Inspection',
        description:
          'Inspect road markings, visibility sightlines, lighting, signage, and nearby commercial CCTV presence.',
      },
      {
        step: '03',
        title: 'Witness & Local Canvassing',
        description:
          'Interview nearby business operators, residents, or security staff who may have observed the incident.',
      },
      {
        step: '04',
        title: 'Official Filing & Timeline Synthesis',
        description:
          'Verify official filing references and align all physical, documentary, and witness timelines.',
      },
    ],
    verificationPoints: [
      'Incident circumstances and exact site environment verification',
      'Available physical evidence and spatial visibility assessment',
      'Independent witness information and voluntary statement recording',
      'Police FIR, GD entry, or statutory incident record corroboration',
      'Emergency response and initial hospital-arrival timing alignment',
    ],
    relevantDocuments: [
      'First Information Report (FIR), General Diary entry, or spot panchnama',
      'Claimant/insured incident report and sketch',
      'Ambulance dispatch or emergency casualty intake timing (where authorised)',
      'Available scene photographs or dashcam/CCTV references',
    ],
    domainSpotlight: {
      eyebrow: 'Spatial & Witness Corroboration',
      title: 'Anchoring Liability Reviews in Real-World Site Conditions',
      description:
        'Evaluating an accident claim purely from written statements misses critical physical context—such as one-way signage, lighting, blind corners, or nearby witnesses.',
      highlights: [
        'Documents exact road geometry, signals, and surrounding landmarks',
        'Verifies whether commercial cameras or nearby establishments existed at the time',
        'Separates direct eyewitness accounts from secondhand hearsay',
      ],
    },
    reportingProcess: [
      {
        title: 'Site Survey & Orientation Exhibits',
        detail:
          'Provides clear, captioned site photographs showing angles, signage, and surroundings.',
      },
      {
        title: 'Official Filing Verification',
        detail:
          'Confirms authenticity and factual alignment of police or statutory incident documents.',
      },
      {
        title: 'Witness & Timeline Digest',
        detail:
          'Presents neutral summaries of witness statements and reconstructed event chronology.',
      },
    ],
    faqs: [
      {
        question: 'How soon can an accident site inspection be initiated?',
        answer:
          'Once scope and referral details are received, site inspection is prioritized promptly so physical traces and witness recollections are documented while fresh.',
      },
      {
        question: 'Do you obtain private CCTV footage without permission?',
        answer:
          'No. Investigators note camera presence and request or review footage only through lawful owner consent or authorised official channels.',
      },
      {
        question: 'Is this service applicable outside motor claims?',
        answer:
          'Yes. Site verification supports personal accident, public liability, workplace incident, and cargo transit claims.',
      },
    ],
    relatedSlugs: [
      'motor-claim-investigation',
      'field-investigation',
      'death-claim-investigation',
      'document-verification',
    ],
  },
  {
    slug: 'death-claim-investigation',
    title: 'Death Claim Investigation',
    shortTitle: 'Death Claims',
    heroHeading: 'Respectful, Authorised Verification for Life & Accidental Death Claims',
    category: 'Health & Life',
    icon: 'death',
    imageSrc: '/images/service-death.jpg',
    imageAlt: 'Dignified civic registry and consultation interior representing death claim verification',
    tagline:
      'Discreet, sensitive verification of available death documentation, hospital information, authorised medical records, and surrounding circumstances.',
    introduction:
      'Early-duration life insurance and accidental death claims require exceptional sensitivity alongside meticulous evidentiary verification. Operating strictly with valid client and claimant authorisations, we corroborate statutory death records, hospital admissions, and relevant prior medical or occupational history.',
    authorizationNotice:
      'Medical records, hospital files, and family/vicinity inquiries in death claim investigations are handled with utmost dignity and strictly under valid policy/claimant authorisations or legal mandate.',
    purpose: [
      'Confirm the authenticity of reported death events and municipal registration records.',
      'Verify relevant medical documentation, hospital information, and occupation disclosures under valid authorisation.',
      'Enable compassionate, timely settlement of valid claims while documenting material non-disclosure objectively.',
    ],
    scope: [
      'Early-duration life insurance, term policy, credit-shield, and accidental death rider claims.',
      'Verification of municipal death certificates, cremation/burial records, and police inquest/post-mortem filings.',
      'Authorised hospital/medical history checks and discreet vicinity/employer corroboration.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Policy & Proposal Review',
        description:
          'Review policy inception, sum assured context, nominee details, and disclosed health/occupation particulars.',
      },
      {
        step: '02',
        title: 'Death & Municipal Record Checks',
        description:
          'Verify death certificate registration numbers, issuing municipal authority, and cremation/burial records.',
      },
      {
        step: '03',
        title: 'Authorised Hospital & Medical Checks',
        description:
          'Present valid claim authorisation to corroborate treating hospital details, cause of death, and relevant prior records.',
      },
      {
        step: '04',
        title: 'Discreet Field & Nominee Verification',
        description:
          'Conduct respectful local and employer inquiries to corroborate identity, occupation, and loss circumstances.',
      },
    ],
    verificationPoints: [
      'Available death documentation (death certificate, municipal entry, and cremation/burial record)',
      'Hospital information and treating-facility confirmation',
      'Relevant medical documentation verification (strictly under valid authorisation)',
      'Circumstances requiring verification (natural vs. accidental cause, police FIR/post-mortem)',
      'Deceased identity, occupation, and nominee relationship corroboration',
    ],
    relevantDocuments: [
      'Municipal death certificate and cremation/burial ground slip',
      'Valid claimant/policy authorisation for medical and hospital record checks',
      'Hospital death summary or casualty records (where hospitalised)',
      'Police FIR, inquest report, and post-mortem report (for unnatural/accidental deaths)',
      'Proposal form disclosures and nominee KYC details provided by insurer',
    ],
    domainSpotlight: {
      eyebrow: 'Dignity & Evidentiary Care',
      title: 'Balancing Human Sensitivity With Thorough Factual Verification',
      description:
        'Bereaved families deserve respectful, non-intrusive interactions. Our investigators corroborate statutory registries and authorised hospital records discreetly without unnecessary distress.',
      highlights: [
        'Confirms authenticity of municipal death registration and issuing records',
        'Reviews hospital and medical history strictly through authorised channels',
        'Supports swift settlement whenever field facts substantiate the claim',
      ],
    },
    reportingProcess: [
      {
        title: 'Statutory & Municipal Confirmation',
        detail:
          'Documents verified registration numbers, issuing offices, and date consistency.',
      },
      {
        title: 'Authorised Hospital & Medical Summary',
        detail:
          'Summarizes cause of death, terminal admission, and authorised prior treatment records.',
      },
      {
        title: 'Discreet Field & Nominee Digest',
        detail:
          'Records respectful corroboration of occupation, identity, and incident circumstances.',
      },
    ],
    faqs: [
      {
        question: 'How do you maintain sensitivity when speaking with bereaved families or neighbors?',
        answer:
          'Investigators follow strict courtesy protocols, keeping inquiries brief, respectful, and focused only on essential factual verification.',
      },
      {
        question: 'Are prior medical records accessed without claimant or policy authorisation?',
        answer:
          'Never. Medical and hospital records are verified only when valid authorisation or lawful entitlement accompanies the referral.',
      },
      {
        question: 'Do you verify both natural and accidental death claims?',
        answer:
          'Yes. We verify municipal and authorised medical records for natural early-duration claims as well as police/post-mortem filings for accidental death claims.',
      },
    ],
    relatedSlugs: [
      'medical-claim-investigation',
      'hospital-verification',
      'accident-investigation',
      'document-verification',
    ],
  },
  {
    slug: 'field-investigation',
    title: 'Field Investigation',
    shortTitle: 'Field Investigation',
    heroHeading: 'On-Ground Field Verification & Local Enquiries Across Jurisdictions',
    category: 'Motor & Field',
    icon: 'field',
    imageSrc: '/images/service-field.jpg',
    imageAlt: 'Commercial urban district streetscape representing on-ground field investigation',
    tagline:
      'Physical field verification, local vicinity enquiries, premises checks, and respectful claimant or witness interviews.',
    introduction:
      'Written submissions alone rarely establish physical reality on the ground. Our field investigation service deploys investigators directly to target locations to inspect premises, interview relevant contacts, and corroborate factual claims firsthand.',
    authorizationNotice:
      'All field visits and local enquiries strictly respect privacy laws, private property boundaries, and non-harassment standards.',
    purpose: [
      'Replace desk assumptions with firsthand physical observation and local corroboration.',
      'Resolve conflicting statements or missing factual context across multi-location claim files.',
      'Verify operational activity, occupancy, and event timelines in person.',
    ],
    scope: [
      'Physical inspections of commercial, residential, workshop, and incident locations.',
      'Respectful local vicinity enquiries with neighbors, building staff, or commercial peers.',
      'Structured in-person interviews with claimants, insureds, and voluntary witnesses.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Scope & Location Mapping',
        description:
          'Define specific factual questions, coordinates, and interview checkpoints prior to field deployment.',
      },
      {
        step: '02',
        title: 'On-Site Premises Inspection',
        description:
          'Visit target locations to verify existence, operational state, signage, and physical surroundings.',
      },
      {
        step: '03',
        title: 'Local Enquiries & Interviews',
        description:
          'Conduct discreet vicinity enquiries and structured factual interviews without confrontation.',
      },
      {
        step: '04',
        title: 'Exhibit & Timestamp Logging',
        description:
          'Document field notes, visit dates, and exterior photographs in an organised evidentiary log.',
      },
    ],
    verificationPoints: [
      'Physical site existence and premises condition verification',
      'Discreet local vicinity and neighborhood enquiries',
      'In-person claimant and voluntary witness interviews',
      'Business activity and operational legitimacy checks',
      'Date-stamped exterior photographic corroboration',
    ],
    relevantDocuments: [
      'Referral brief outlining specific factual questions',
      'Target location addresses, landmarks, and contact details',
      'Relevant claim statements requiring field corroboration',
      'Client authorisation letter where institutional contact is required',
    ],
    domainSpotlight: {
      eyebrow: 'Firsthand Ground Truth',
      title: 'Closing Factual Gaps That Desk Reviews Cannot Resolve',
      description:
        'Whether confirming an operating workshop, verifying a commercial loss location, or reconciling divergent accounts, direct field verification provides tangible clarity.',
      highlights: [
        'Confirms real-world premises conditions rather than relying on static records',
        'Coordinates seamlessly across multiple cities or jurisdictions',
        'Documents direct observations separately from third-party statements',
      ],
    },
    reportingProcess: [
      {
        title: 'Field Visit Chronology',
        detail:
          'Lists exact visit dates, locations attended, and verification actions completed.',
      },
      {
        title: 'Interview & Enquiry Summary',
        detail:
          'Records neutral, source-attributed accounts obtained during field enquiries.',
      },
      {
        title: 'Photographic Exhibit Log',
        detail:
          'Provides clear, captioned site photographs supporting written findings.',
      },
    ],
    faqs: [
      {
        question: 'Can field investigation cover multiple cities for a single claim?',
        answer:
          'Yes. When a claimant lives in one city and the incident or hospitalisation occurred in another, field checks can be coordinated across both locations.',
      },
      {
        question: 'How do investigators conduct local enquiries discreetly?',
        answer:
          'Enquiries are conducted politely and neutrally, avoiding disclosure of sensitive claim or medical details to uninvolved third parties.',
      },
      {
        question: 'Are interviews coercive or confrontational?',
        answer:
          'Never. Participation by witnesses and contacts is voluntary, and all interactions adhere to strict professional conduct.',
      },
    ],
    relatedSlugs: [
      'address-verification',
      'accident-investigation',
      'motor-claim-investigation',
      'employment-verification',
    ],
  },
  {
    slug: 'address-verification',
    title: 'Address Verification',
    shortTitle: 'Address Verification',
    heroHeading: 'Physical Residential & Business Address Verification for Claim Integrity',
    category: 'Verification & Records',
    icon: 'address',
    imageSrc: '/images/service-address.jpg',
    imageAlt: 'Contemporary residential and commercial building exterior representing address verification',
    tagline:
      'On-site verification of residential and business addresses to confirm physical existence, occupancy status, and jurisdictional accuracy.',
    introduction:
      'Incomplete, outdated, or shell addresses hinder claim correspondence, underwriting risk evaluation, and legal notice delivery. We conduct physical address visits to verify whether a policyholder, claimant, nominee, clinic, or business vendor genuinely resides or operates at the stated premises.',
    authorizationNotice:
      'Address checks rely solely on lawful exterior observation, respectful occupant confirmation, and discreet building or neighborhood verification.',
    purpose: [
      'Verify genuine residential or commercial occupancy for individuals, nominees, or business entities.',
      'Identify vacant plots, shell offices, or mismatched jurisdictional addresses prior to payout or correspondence.',
      'Confirm forwarding details when occupants have shifted.',
    ],
    scope: [
      'Residential address verification for policyholders, claimants, and beneficiaries.',
      'Business premises verification for hospitals, repair garages, employers, and vendors.',
      'Occupancy tenure and ownership/tenancy confirmation where disclosed.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Address & Landmark Validation',
        description:
          'Review postal address, pin code, unit details, and contact information provided in the referral.',
      },
      {
        step: '02',
        title: 'Physical Premises Visit',
        description:
          'Visit the address to verify building presence, flat/office numbering, and visible nameplates or signage.',
      },
      {
        step: '03',
        title: 'Discreet Occupancy Confirmation',
        description:
          'Confirm occupancy status with available residents, reception, building security, or immediate neighbors.',
      },
      {
        step: '04',
        title: 'Landmark & Visual Logging',
        description:
          'Capture exterior building and street-landmark photographs with visit timestamps.',
      },
    ],
    verificationPoints: [
      'Physical existence and accessibility of residential or business premises',
      'Current occupancy status (resident, commercial tenant, shifted, or vacant)',
      'Linkage of named individual, nominee, or business to the address',
      'Approximate duration of stay or commercial operation',
      'Exterior landmark and building photographic confirmation',
    ],
    relevantDocuments: [
      'Stated residential or commercial address and contact number',
      'Supporting address proof copy (if submitted for corroboration)',
      'Name of resident, nominee, or commercial entity to confirm',
    ],
    domainSpotlight: {
      eyebrow: 'Residential & Commercial Checks',
      title: 'Distinguishing Genuine Premises From Shell or Shifted Addresses',
      description:
        'Digital map lookups cannot verify whether an office unit is active or a claimant actually resides at a stated address. Physical attendance delivers definitive confirmation.',
      highlights: [
        'Covers both urban apartment complexes and semi-urban or rural addresses',
        'Verifies commercial signage and active operations for vendor or clinic addresses',
        'Documents relocation leads if the subject no longer occupies the address',
      ],
    },
    reportingProcess: [
      {
        title: 'Clear Verification Status',
        detail:
          'Categorizes findings clearly as Confirmed, Shifted, Partially Confirmed, or Untraceable.',
      },
      {
        title: 'Occupancy & Tenure Notes',
        detail:
          'Summarizes occupancy confirmation and disclosed length of stay or business presence.',
      },
      {
        title: 'Exterior Visual Proof',
        detail:
          'Includes clear street-landmark and premises exterior photographs.',
      },
    ],
    faqs: [
      {
        question: 'Can you verify both residential and commercial business addresses?',
        answer:
          'Yes. We verify residential addresses for insureds, claimants, and nominees as well as commercial addresses for employers, repair workshops, vendors, and clinics.',
      },
      {
        question: 'What happens if the person has moved from the stated address?',
        answer:
          'Investigators document when they vacated (if known through building management or neighbors) and note any forwarding address information shared voluntarily.',
      },
      {
        question: 'Do investigators enter private residences without invitation?',
        answer:
          'No. All checks are conducted from public access points, building reception, or doorways with occupant cooperation.',
      },
    ],
    relatedSlugs: [
      'field-investigation',
      'employment-verification',
      'hospital-verification',
      'document-verification',
    ],
  },
  {
    slug: 'employment-verification',
    title: 'Employment Verification',
    shortTitle: 'Employment Verification',
    heroHeading: 'Consent-Based Employment & Income Verification for Disability & Life Claims',
    category: 'Verification & Records',
    icon: 'employment',
    imageSrc: '/images/service-employment.jpg',
    imageAlt: 'Modern corporate records verification corridor and office reception representing consent-based employment verification',
    tagline:
      'Verification of employer legitimacy, employment tenure, role duties, attendance timelines, and income documentation with proper consent and authorisation.',
    introduction:
      'Loss-of-income, disability, workers’ compensation, and life insurance claims often turn on verified employment status and occupational disclosures. Operating strictly with appropriate claimant consent and client authorisation, we confirm employer existence, tenure, attendance alignment, and submitted remuneration records.',
    authorizationNotice:
      'Employment, HR, attendance, and salary verifications are performed strictly pursuant to appropriate written consent, policy authorisation, and applicable privacy rules.',
    purpose: [
      'Confirm employer legitimacy and active operational presence at the stated workplace.',
      'Verify employment tenure, designation, and attendance records under valid consent.',
      'Corroborate wage-loss calculations or occupational risk disclosures accurately.',
    ],
    scope: [
      'Verification of corporate offices, MSME employers, and commercial workplaces.',
      'Authorised HR/payroll confirmation of employment dates, role, leave, and salary documents.',
      'Correlation of physical job requirements in disability or personal accident claims.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Consent & Record Check',
        description:
          'Verify valid claimant consent/authorisation and review submitted salary slips or employment letters.',
      },
      {
        step: '02',
        title: 'Employer Workplace Inspection',
        description:
          'Visit or verify the employer’s physical workplace to confirm genuine business operations.',
      },
      {
        step: '03',
        title: 'Authorised HR Confirmation',
        description:
          'Contact the authorised HR or administrative desk with consent documentation to confirm tenure and attendance.',
      },
      {
        step: '04',
        title: 'Occupation & Income Reconciliation',
        description:
          'Compare verified role, attendance around incident dates, and salary records against claim submissions.',
      },
    ],
    verificationPoints: [
      'Employer physical existence and commercial legitimacy',
      'Claimant employment status, tenure, and job designation (with consent)',
      'Attendance and leave alignment around hospitalisation or incident dates',
      'Salary certificate and payroll document consistency (under authorisation)',
      'Nature of occupational duties and physical exposure',
    ],
    relevantDocuments: [
      'Signed claimant consent or policy employment verification authorisation',
      'Appointment letter, employee ID details, or experience certificate',
      'Salary slips, bank credit summaries (if provided by claimant), or Form/tax certificates',
      'Employer leave certificate or absence record for wage-loss claims',
    ],
    domainSpotlight: {
      eyebrow: 'Consent-First HR Verification',
      title: 'Respecting Workplace Privacy While Verifying Income & Tenure',
      description:
        'Discreet employer checks require balancing accurate occupational corroboration with strict respect for employee privacy and HR authorisation procedures.',
      highlights: [
        'Confirms whether the named employer actually operates at the stated office',
        'Verifies leave and attendance periods strictly under valid consent',
        'Prevents unnecessary disclosure of private medical details to employers',
      ],
    },
    reportingProcess: [
      {
        title: 'Employer Legitimacy Summary',
        detail:
          'Documents workplace premises, business activity, and authorised HR verification contact.',
      },
      {
        title: 'Tenure & Attendance Matrix',
        detail:
          'Confirms employment dates, role, and absence alignment around claimed events.',
      },
      {
        title: 'Income Consistency Assessment',
        detail:
          'Highlights alignment or discrepancies between submitted salary proofs and authorised confirmation.',
      },
    ],
    faqs: [
      {
        question: 'Why is consent or authorisation required for employment verification?',
        answer:
          'Employers legitimately require proof of employee consent or policy authorisation before confirming HR, attendance, or payroll records. We always operate within those consent boundaries.',
      },
      {
        question: 'Do you disclose a claimant’s medical diagnosis to their employer?',
        answer:
          'No. Employment checks confirm employment status, role, tenure, and absence dates without sharing confidential clinical diagnoses.',
      },
      {
        question: 'Can you verify self-employed or small-business claimants?',
        answer:
          'Yes. Through field and address verification, we check whether the stated commercial enterprise physically exists and operates.',
      },
    ],
    relatedSlugs: [
      'document-verification',
      'address-verification',
      'field-investigation',
      'death-claim-investigation',
    ],
  },
  {
    slug: 'document-verification',
    title: 'Document Verification',
    shortTitle: 'Document Verification',
    heroHeading: 'Primary-Source Authenticity & Consistency Checks for Claim Documents',
    category: 'Verification & Records',
    icon: 'document',
    imageSrc: '/images/service-document.jpg',
    imageAlt: 'Archival ledger and verification folders under desk lighting representing primary-source document authentication',
    tagline:
      'Primary-source authenticity and internal consistency checks of submitted certificates, bills, official filings, and supporting claim exhibits.',
    introduction:
      'Digitally altered invoices, mismatched certificate numbers, and backdated forms expose insurers and institutions to preventable leakage. We authenticate submitted documents directly at issuing offices, authorised hospital desks, municipal registries, and commercial issuers.',
    authorizationNotice:
      'Document authentication uses official public verification channels, physical issuer visits, and valid client authorisations—never unauthorized system intrusion.',
    purpose: [
      'Verify whether submitted certificates, bills, and filings were genuinely issued by the named authority.',
      'Identify altered amounts, forged stamps, mismatched serial numbers, or internal date inconsistencies.',
      'Provide claims teams with clear documentary provenance before adjudication.',
    ],
    scope: [
      'Authorised medical bills, discharge summaries, and diagnostic receipts.',
      'Municipal death/birth certificates, police FIR/GD extracts, and driving licenses.',
      'Garage repair invoices, salary certificates, and vendor commercial bills.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Visual & Metadata Screening',
        description:
          'Inspect submitted documents for formatting anomalies, serial sequence logic, and internal date consistency.',
      },
      {
        step: '02',
        title: 'Issuing-Source Identification',
        description:
          'Identify the primary hospital desk, municipal registrar, workshop, or official office named on the document.',
      },
      {
        step: '03',
        title: 'Authorised Primary Authentication',
        description:
          'Verify document issuance and particulars via official portals or authorised in-person confirmation.',
      },
      {
        step: '04',
        title: 'Provenance & Variance Reporting',
        description:
          'Document exact confirmation status and highlight any unconfirmed or altered particulars.',
      },
    ],
    verificationPoints: [
      'Issuing authority existence and official format consistency',
      'Registration, invoice, or serial number cross-checking at primary source',
      'Issue date, stamp, and signatory corroboration',
      'Internal consistency across multi-page submissions and totals',
      'Detection of altered figures or mismatched exhibit details',
    ],
    relevantDocuments: [
      'Clear copies of submitted certificates, bills, or statutory filings',
      'Supporting reference numbers (FIR no., registration no., invoice no.)',
      'Applicable client or claimant authorisation for restricted issuers (hospitals/employers)',
    ],
    domainSpotlight: {
      eyebrow: 'Primary-Source Provenance',
      title: 'Verifying Paper & Digital Exhibits Directly at the Issuing Desk',
      description:
        'A polished PDF can conceal altered dates or fabricated invoice numbers. Checking directly with the issuing registry or authorised billing office establishes real provenance.',
      highlights: [
        'Cross-checks serial numbers and totals against primary issuer records',
        'Separates genuine clerical typos from material alterations',
        'Creates a clean audit trail for claims review committees',
      ],
    },
    reportingProcess: [
      {
        title: 'Exhibit Verification Schedule',
        detail:
          'Lists each document reviewed alongside a clear status (Genuine, Discrepant, or Unconfirmed).',
      },
      {
        title: 'Issuing-Office Attribution',
        detail:
          'Records the verified issuing office, registry reference, and date of verification.',
      },
      {
        title: 'Annotated Variance Notes',
        detail:
          'Explains specific numerical, date, or format variances discovered during review.',
      },
    ],
    faqs: [
      {
        question: 'Can you verify both government-issued certificates and commercial bills?',
        answer:
          'Yes. Subject to public availability or valid client authorisation, we verify municipal certificates, police filings, hospital bills, repair invoices, and employment certificates.',
      },
      {
        question: 'Do you guarantee detection of every forged document?',
        answer:
          'No agency can guarantee detection in every circumstance, especially if an issuer refuses confirmation. We document exact verification steps taken and report what could or could not be confirmed.',
      },
      {
        question: 'What is needed to start a document verification assignment?',
        answer:
          'Clear copies of the exhibits to be verified, the issuing authority details, and any required authorisation letter.',
      },
    ],
    relatedSlugs: [
      'medical-claim-investigation',
      'hospital-verification',
      'motor-claim-investigation',
      'death-claim-investigation',
    ],
  },
];

export function getAllServices(): InvestigationServiceDetail[] {
  return investigationServices;
}

export function getServiceBySlug(slug: string): InvestigationServiceDetail | undefined {
  return investigationServices.find((service) => service.slug === slug);
}

export function getRelatedServices(slugs: string[]): InvestigationServiceDetail[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is InvestigationServiceDetail => Boolean(item));
}

export const howServicesWorkSteps = [
  {
    step: '01',
    title: 'Submit Authorised Referral',
    description:
      'Share the claim category, jurisdiction, and specific verification questions through our confidential intake desk.',
  },
  {
    step: '02',
    title: 'Scope & Permission Check',
    description:
      'We confirm conflict clearance, lawful scope boundaries, and any required written permissions before deployment.',
  },
  {
    step: '03',
    title: 'Field or Source Verification',
    description:
      'Investigators inspect locations, corroborate institutional records, and conduct respectful factual inquiries.',
  },
  {
    step: '04',
    title: 'Deliver Objective Report',
    description:
      'Verified observations and exhibits are compiled into a neutral dossier delivered exclusively to the authorised client.',
  },
];

export const servicesOverviewFaqs = [
  {
    question: 'Can multiple verification services be combined on a single claim file?',
    answer:
      'Yes. Complex claims often combine disciplines—such as pairing Medical Claim Investigation with Hospital Verification, or Motor Claim Investigation with Document and Address Verification.',
  },
  {
    question: 'Do you access medical or employment records without permission?',
    answer:
      'No. Confidential medical, hospital, HR, and personal records are verified strictly pursuant to valid policy consents, written claimant or employer authorisations, or lawful channels.',
  },
  {
    question: 'How do I know which service to select when submitting an enquiry?',
    answer:
      'You can explore each individual service page to review its scope and verification points, or select General / Multi-Service Enquiry on the Contact Us form and describe your verification goal.',
  },
  {
    question: 'Are your investigation findings presented neutrally?',
    answer:
      'Yes. Every report documents primary-source facts objectively—confirming genuine claims as clearly as identifying material discrepancies.',
  },
];
