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

export interface InvestigationServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  icon: ServiceIconKey;
  tagline: string;
  introduction: string;
  authorizationNotice: string;
  purpose: string[];
  scope: string[];
  methodology: MethodologyStep[];
  verificationPoints: string[];
  reportingProcess: ReportingStage[];
  relatedSlugs: string[];
}

export const investigationServices: InvestigationServiceDetail[] = [
  {
    slug: 'medical-claim-investigation',
    title: 'Medical Claim Investigation',
    shortTitle: 'Medical Claims',
    category: 'Health & Life',
    icon: 'medical',
    tagline:
      'Authorized, primary-source verification of clinical treatment timelines, hospital stays, billing records, and supporting medical submissions.',
    introduction:
      'Medical and health insurance claims require careful verification when treatment duration, billed procedures, or pre-existing medical disclosures raise factual questions. Working strictly within applicable privacy rules and valid client or claimant authorizations, our investigators verify submitted records against primary institutional sources.',
    authorizationNotice:
      'All medical, IPD/OPD, and diagnostic verifications are conducted strictly pursuant to valid policy authorizations, signed claimant consent, or lawful referral mandates—never through unauthorized access to confidential medical records.',
    purpose: [
      'Confirm that the billed clinical episode aligns with documented patient identity and admission timelines.',
      'Identify discrepancies, altered invoices, duplicate billing, or undisclosed pre-existing conditions prior to claim settlement.',
      'Support fair, timely payout of valid health and personal accident claims backed by verified facts.',
    ],
    scope: [
      'Verification of submitted medical claims for individual, group health, and personal accident policies (with proper authorization).',
      'Direct coordination with billing desks, medical record departments, and pharmacies where permitted.',
      'Cross-referencing of submitted treatment dates against prior policy disclosures provided by the referring insurer or TPA.',
    ],
    methodology: [
      {
        step: '01',
        title: 'File & Authorization Review',
        description:
          'Confirm valid claim authorization, examine submitted clinical records, and map key verification triggers.',
      },
      {
        step: '02',
        title: 'Claimant & Identity Corroboration',
        description:
          'Verify patient identity, treatment history, and admission narrative through respectful, lawful contact.',
      },
      {
        step: '03',
        title: 'Authorized Facility & Record Verification',
        description:
          'Present proper consent/authorization to confirm admission logs, IPD/OPD registers, treatment notes, and discharge records.',
      },
      {
        step: '04',
        title: 'Billing & Documentary Reconciliation',
        description:
          'Compare itemized hospital bills, pharmacy receipts, and diagnostic reports against institutional tariffs and clinical timelines.',
      },
    ],
    verificationPoints: [
      'Patient identity verification',
      'Hospital admission verification',
      'IPD and OPD record verification (under valid authorization)',
      'Treatment details and clinical timeline consistency',
      'Discharge documentation authentication',
      'Medical bill verification against itemized tariffs',
      'Supporting document verification (lab reports, prescriptions, and pharmacy slips)',
    ],
    reportingProcess: [
      {
        title: 'Chronological Clinical Timeline',
        detail:
          'Maps policy inception, reported symptom onset, admission, procedures, and discharge dates.',
      },
      {
        title: 'Source-Attributed Findings',
        detail:
          'Records exactly which records and institutional contacts confirmed or contradicted submitted items under authorization.',
      },
      {
        title: 'Billing Variance Schedule',
        detail:
          'Itemizes any discrepancies between claimed bills, pharmacy invoices, and primary institutional records.',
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
    category: 'Health & Life',
    icon: 'hospital',
    tagline:
      'On-site institutional verification of hospital infrastructure, registration credentials, clinical staffing, and admission record authenticity.',
    introduction:
      'Health insurers and TPAs face recurring exposure from non-existent clinics, under-equipped facilities billing for intensive care, or fabricated inpatient paperwork. Our investigators conduct direct physical inspections and authorized administrative checks to verify hospital legitimacy and operational capability.',
    authorizationNotice:
      'Institutional record inspections are conducted through authorized administrative channels and valid claim documentation, preserving patient confidentiality at every step.',
    purpose: [
      'Verify the physical existence, active operation, and stated clinical infrastructure of treating hospitals or nursing homes.',
      'Protect cashless networks and reimbursement desks against phantom facilities or inflated bed-category billing.',
      'Provide TPAs and SIU teams with reliable photographic and administrative verification of provider credentials.',
    ],
    scope: [
      'Physical site inspections of hospitals, day-care clinics, diagnostic centers, and nursing homes.',
      'Verification of active signage, bed capacity, ICU/OT availability, and publicly displayed registration details.',
      'Authorized validation of inpatient/outpatient registers and treating practitioner credentials.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Provider Profile Triage',
        description:
          'Review facility address, stated specialty, registration numbers, and billing patterns flagged by the referring organization.',
      },
      {
        step: '02',
        title: 'Unannounced Site Inspection',
        description:
          'Visit the physical premises to document signage, reception operations, ward capacity, ICU/OT setup, and pharmacy presence.',
      },
      {
        step: '03',
        title: 'Credential & Register Checks',
        description:
          'Verify publicly listed or authorized medical council registrations and confirm facility record-keeping practices.',
      },
      {
        step: '04',
        title: 'Photographic & Fact Compilation',
        description:
          'Compile time-stamped exterior/interior site observations and neighborhood corroboration into a clear facility brief.',
      },
    ],
    verificationPoints: [
      'Physical premises existence and signage verification',
      'Bed count, ICU, operating theatre, and diagnostic equipment presence',
      'Publicly verifiable hospital registration and statutory licenses',
      'Treating physician availability and credential verification',
      'Authorized IPD/OPD register structure and billing desk confirmation',
      'In-house pharmacy and diagnostic lab operational checks',
    ],
    reportingProcess: [
      {
        title: 'Facility Infrastructure Profile',
        detail:
          'Documents verified bed strength, active departments, and visible medical infrastructure.',
      },
      {
        title: 'Time-Stamped Site Exhibits',
        detail:
          'Includes clear exterior, reception, and surrounding-area photographs captured lawfully.',
      },
      {
        title: 'Provider Risk Summary',
        detail:
          'Highlights inconsistencies between billed services (e.g., ICU/surgical claims) and observed facility capability.',
      },
    ],
    relatedSlugs: [
      'medical-claim-investigation',
      'document-verification',
      'field-investigation',
      'address-verification',
    ],
  },
  {
    slug: 'motor-claim-investigation',
    title: 'Motor Claim Investigation',
    shortTitle: 'Motor Claims',
    category: 'Motor & Field',
    icon: 'motor',
    tagline:
      'Fact-based verification of motor own-damage and third-party claims covering incident circumstances, driver identity, vehicle damage, and documentation.',
    introduction:
      'Motor insurance claims frequently present disputed facts—ranging from late reporting and suspected driver substitution to pre-existing vehicle damage or policy-inception manipulation. We verify the physical, documentary, and witness facts surrounding each motor claim.',
    authorizationNotice:
      'Field checks, garage inspections, and witness interviews are performed lawfully without coercion or unauthorized access to restricted registries.',
    purpose: [
      'Validate whether the reported accident circumstances align with observed vehicle damage and physical timelines.',
      'Verify driver identity, licensing status, and available vehicle documentation at the time of loss.',
      'Provide own-damage (OD) and third-party (TP) claims teams with defensible factual evidence.',
    ],
    scope: [
      'Commercial fleet, private passenger, two-wheeler, and third-party liability motor claims.',
      'Garage and workshop vehicle inspections paired with spot visits along reported accident corridors.',
      'Interviews with the insured, named driver, passengers, and independent bystanders.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Policy & Claim Brief Review',
        description:
          'Analyze policy inception dates, reported time of loss, FIR/GD entries, and initial survey observations.',
      },
      {
        step: '02',
        title: 'Accident Corridor & Spot Visit',
        description:
          'Inspect the reported incident location, road geometry, traffic conditions, and nearby commercial CCTV availability.',
      },
      {
        step: '03',
        title: 'Vehicle & Garage Inspection',
        description:
          'Document vehicle damage patterns, odometer/VIN details, and repair status at the designated workshop.',
      },
      {
        step: '04',
        title: 'Driver & Witness Corroboration',
        description:
          'Verify driver details, available vehicle documents, and independent witness statements.',
      },
    ],
    verificationPoints: [
      'Accident circumstances and timeline plausibility',
      'Vehicle damage inspection and impact-consistency review',
      'Driver details, identity, and driving license verification',
      'Available vehicle documentation (registration, permit, fitness, and policy records)',
      'Witness information and local spot canvassing',
    ],
    reportingProcess: [
      {
        title: 'Incident & Damage Correlation',
        detail:
          'Compares reported collision narrative against physical vehicle damage and road conditions.',
      },
      {
        title: 'Driver & Document Verification Log',
        detail:
          'Confirms driver identity, license validity, and verified vehicle documentation.',
      },
      {
        title: 'Witness & Spot Exhibits',
        detail:
          'Organizes signed/recorded witness accounts, spot sketches, and date-stamped photographs.',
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
    category: 'Motor & Field',
    icon: 'accident',
    tagline:
      'On-site incident reconstruction, police record corroboration, and independent witness canvassing for casualty, transit, and personal accident claims.',
    introduction:
      'Serious bodily injury, workplace, transit, and public liability accidents often produce conflicting accounts or delayed notifications. Our accident investigation practice reconstructs what occurred on the ground through disciplined scene inspection and factual corroboration.',
    authorizationNotice:
      'Scene inquiries and official record verifications rely strictly on lawful observation, voluntary witness cooperation, and authorized record access.',
    purpose: [
      'Establish an objective factual sequence for complex road, workplace, or public-premises accidents.',
      'Verify official police, emergency response, or statutory incident reports submitted with the claim.',
      'Identify contributory circumstances, third-party involvement, or staged-incident indicators.',
    ],
    scope: [
      'Scene canvassing and spatial documentation for motor, personal accident, and liability losses.',
      'Verification of police FIRs, general diary entries, panchnama, and emergency-dispatch timelines.',
      'Independent non-party witness identification and factual statement collection.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Incident Mapping & Trigger Review',
        description:
          'Review claim notice, reported coordinates, weather/time context, and submitted emergency documents.',
      },
      {
        step: '02',
        title: 'Physical Scene Documentation',
        description:
          'Visit the site to document sightlines, signage, road markings, structural hazards, and neighboring establishments.',
      },
      {
        step: '03',
        title: 'Official & Bystander Corroboration',
        description:
          'Verify police/emergency filing references and interview nearby shopkeepers, security staff, or eyewitnesses.',
      },
      {
        step: '04',
        title: 'Chronological Reconstruction',
        description:
          'Synthesize spatial observations, timestamps, and witness accounts into an objective event timeline.',
      },
    ],
    verificationPoints: [
      'Exact accident site coordinates and physical environment inspection',
      'Police report, FIR, or statutory incident entry verification',
      'Independent eyewitness and local business canvassing',
      'Ambulance, rescue, and initial hospital-arrival timing corroboration',
      'Potential third-party liability and subrogation indicators',
    ],
    reportingProcess: [
      {
        title: 'Site Diagram & Visual Survey',
        detail:
          'Provides clear orientation photographs and spatial context of the incident location.',
      },
      {
        title: 'Official Record Verification Summary',
        detail:
          'Confirms authenticity and consistency of submitted police or statutory incident records.',
      },
      {
        title: 'Witness Statement Digest',
        detail:
          'Presents neutral, clearly attributed accounts from non-party witnesses.',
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
    category: 'Health & Life',
    icon: 'death',
    tagline:
      'Discreet, sensitive, and thorough verification of life and accidental death claims—corroborating statutory records, medical history, and loss circumstances.',
    introduction:
      'Early-duration life insurance and accidental death claims demand both human sensitivity and meticulous evidentiary care. Conducted under strict confidentiality and valid client authorizations, our investigations verify death documentation, prior medical history, and surrounding circumstances.',
    authorizationNotice:
      'All medical, hospital, and statutory checks in death claim inquiries are performed respectfully and strictly under valid policy/claimant authorizations or legal mandate.',
    purpose: [
      'Confirm the authenticity of reported death events and statutory registration records.',
      'Verify whether relevant pre-existing illnesses, occupation disclosures, or accident circumstances match policy representations.',
      'Support swift, compassionate settlement of genuine death claims while documenting material discrepancies.',
    ],
    scope: [
      'Early-duration life insurance claims, accidental death riders, and credit-shield death claims.',
      'Verification of municipal death registries, hospital records (with authorization), and police inquest/post-mortem filings.',
      'Discreet neighborhood, employer, and nominee identity corroboration.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Policy & Proposal Review',
        description:
          'Examine policy inception date, sum assured context, nominee details, and disclosed health or occupation history.',
      },
      {
        step: '02',
        title: 'Death & Statutory Record Checks',
        description:
          'Verify municipal death certificates, cremation/burial records, and police or post-mortem filings where applicable.',
      },
      {
        step: '03',
        title: 'Authorized Hospital & Medical Checks',
        description:
          'Present proper claim authorization to corroborate hospitalization records, cause of death, and relevant medical documentation.',
      },
      {
        step: '04',
        title: 'Discreet Field & Vicinity Inquiries',
        description:
          'Confirm deceased identity, occupation profile, and surrounding circumstances respectfully through local contacts.',
      },
    ],
    verificationPoints: [
      'Available death documentation (death certificate, municipal entry, and cremation/burial record)',
      'Hospital information and treating-facility verification',
      'Relevant medical documentation (accessed strictly under valid authorization)',
      'Circumstances requiring verification (natural vs. accidental cause, timeline, and police/inquest filings)',
      'Deceased identity, occupation, and nominee relationship corroboration',
    ],
    reportingProcess: [
      {
        title: 'Statutory & Municipal Confirmation',
        detail:
          'Documents registration numbers, issuing authorities, and consistency across death certificates.',
      },
      {
        title: 'Authorized Medical & Hospital Brief',
        detail:
          'Summarizes verified admission, cause-of-death, and prior treatment history under valid consent.',
      },
      {
        title: 'Field & Circumstance Assessment',
        detail:
          'Provides neutral, respectful corroboration of surrounding facts and nominee details.',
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
    category: 'Motor & Field',
    icon: 'field',
    tagline:
      'On-ground verification, vicinity canvassing, and lawful claimant/witness interviews across complex insurance and corporate risk files.',
    introduction:
      'Remote desk reviews cannot verify physical reality on the ground. Our field investigation service deploys trained investigators to inspect locations, conduct respectful in-person interviews, and corroborate submitted claim narratives firsthand.',
    authorizationNotice:
      'Field operations strictly respect privacy boundaries, trespass laws, and non-harassment standards at all times.',
    purpose: [
      'Replace unverified assumptions with firsthand physical and local corroboration.',
      'Resolve contradictory claimant, witness, or provider statements through structured field interviews.',
      'Verify business, residential, and incident locations accurately across jurisdictions.',
    ],
    scope: [
      'On-site inspections, local vicinity inquiries, and recorded/written witness interviews.',
      'Verification of commercial premises, operational activity, and loss-site conditions.',
      'Multi-location coordination for claims spanning separate residential and incident districts.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Assignment Briefing',
        description:
          'Define exact factual questions, geographical coordinates, and interview objectives before field deployment.',
      },
      {
        step: '02',
        title: 'Site & Vicinity Canvassing',
        description:
          'Visit target locations to document physical surroundings and conduct discreet neighborhood inquiries.',
      },
      {
        step: '03',
        title: 'Structured Interviews',
        description:
          'Speak respectfully with claimants, employers, or witnesses to record consistent chronological facts.',
      },
      {
        step: '04',
        title: 'Exhibit Verification',
        description:
          'Log date-stamped photographs, GPS/location context, and signed confirmations into the case file.',
      },
    ],
    verificationPoints: [
      'Physical site inspection and neighborhood corroboration',
      'Claimant and witness factual interviews',
      'Premises occupancy and operational activity verification',
      'Timeline consistency across separate geographic locations',
      'Date-stamped visual and documentary exhibit collection',
    ],
    reportingProcess: [
      {
        title: 'Field Activity Log',
        detail:
          'Records visit dates, locations inspected, and contacts interviewed without ambiguity.',
      },
      {
        title: 'Corroborated Findings Summary',
        detail:
          'Separates directly observed facts from third-party statements.',
      },
      {
        title: 'Visual Exhibit Packet',
        detail:
          'Includes clear, captioned photographs supporting the written report.',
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
    category: 'Verification & Records',
    icon: 'address',
    tagline:
      'Physical verification of residential, commercial, and nominee addresses to confirm occupancy, identity linkage, and jurisdictional accuracy.',
    introduction:
      'Incorrect, temporary, or fabricated addresses complicate claim correspondence, underwriting integrity, and legal notice delivery. We perform physical address checks to verify whether an individual, nominee, or commercial entity genuinely resides or operates at a stated location.',
    authorizationNotice:
      'Address checks are conducted through lawful exterior inspection, authorized occupant contact, and respectful vicinity confirmation.',
    purpose: [
      'Confirm true residential or business occupancy for policyholders, claimants, nominees, or vendors.',
      'Detect shell offices, vacant plots, or mismatched jurisdictional declarations early in the claim lifecycle.',
      'Establish reliable contact details for statutory notices or legal correspondence.',
    ],
    scope: [
      'Residential address checks for insureds, claimants, and beneficiaries.',
      'Commercial premises verification for clinics, repair workshops, employers, and corporate vendors.',
      'Occupancy duration and ownership/tenancy status corroboration where disclosed.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Location & Landmark Mapping',
        description:
          'Validate postal details, pin codes, and jurisdictional landmarks provided on the claim or policy file.',
      },
      {
        step: '02',
        title: 'Physical Premises Visit',
        description:
          'Attend the stated address to confirm building existence, unit number, nameplate, or commercial signage.',
      },
      {
        step: '03',
        title: 'Occupant & Vicinity Confirmation',
        description:
          'Confirm residency or business presence with occupants, building security, or immediate neighbors discreetly.',
      },
      {
        step: '04',
        title: 'Photographic & Geo Documentation',
        description:
          'Capture exterior landmark and premises photographs with clear visit timestamps.',
      },
    ],
    verificationPoints: [
      'Physical existence and accessibility of stated address',
      'Current occupancy status (owner, tenant, commercial operator, or vacant)',
      'Approximate duration of stay or business operation',
      'Identity linkage with named claimant, insured, or nominee',
      'Exterior landmark and premises photographic confirmation',
    ],
    reportingProcess: [
      {
        title: 'Occupancy Confirmation Status',
        detail:
          'Clearly states Confirmed, Partially Confirmed, Shifted, or Untraceable with supporting reasons.',
      },
      {
        title: 'Premises Visual Record',
        detail:
          'Provides exterior building and street-landmark photographs for audit clarity.',
      },
      {
        title: 'Alternative Contact Leads',
        detail:
          'Documents forwarding details if occupants have relocated.',
      },
    ],
    relatedSlugs: [
      'field-investigation',
      'employment-verification',
      'document-verification',
      'hospital-verification',
    ],
  },
  {
    slug: 'employment-verification',
    title: 'Employment Verification',
    shortTitle: 'Employment Verification',
    category: 'Verification & Records',
    icon: 'employment',
    tagline:
      'Discreet verification of claimant employment status, role, work attendance, and income documentation for disability, PA, and life claims.',
    introduction:
      'Loss-of-income, disability, workers’ compensation, and life insurance claims often depend on accurate employment and salary disclosures. Under proper client authorization, we verify employer existence, job tenure, attendance around incident dates, and submitted income records.',
    authorizationNotice:
      'Employer contacts and HR record confirmations are conducted respectfully and strictly pursuant to applicable authorizations and privacy rules.',
    purpose: [
      'Validate stated occupation, employer legitimacy, and active employment status prior to or following a claim event.',
      'Corroborate wage-loss calculations, salary slips, and leave records in personal accident or disability claims.',
      'Identify undisclosed hazardous occupations or fabricated employer certificates.',
    ],
    scope: [
      'Verification of corporate offices, MSME employers, and self-employed commercial establishments.',
      'HR/payroll confirmation of tenure, designation, and attendance records (with proper authorization).',
      'Correlation of occupational duties against claimed functional disability.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Employer & Record Review',
        description:
          'Inspect submitted salary slips, employment letters, tax/registration identifiers, and authorization forms.',
      },
      {
        step: '02',
        title: 'Physical Workplace Check',
        description:
          'Confirm the employer’s physical workplace exists and conducts genuine commercial operations.',
      },
      {
        step: '03',
        title: 'Authorized HR Confirmation',
        description:
          'Present valid authorization to verify employment tenure, designation, attendance, and remuneration.',
      },
      {
        step: '04',
        title: 'Occupation & Risk Reconciliation',
        description:
          'Compare verified job duties against policy disclosures and claimed disability duration.',
      },
    ],
    verificationPoints: [
      'Employer physical existence and business registration legitimacy',
      'Claimant or insured employment status, tenure, and job title',
      'Attendance and leave alignment around reported incident or hospitalization dates',
      'Salary certificate and payroll consistency (under valid authorization)',
      'Nature of occupational duties and physical risk exposure',
    ],
    reportingProcess: [
      {
        title: 'Employer Authenticity Profile',
        detail:
          'Documents company premises, business activity, and verification contact details.',
      },
      {
        title: 'Employment & Attendance Matrix',
        detail:
          'Summarizes confirmed tenure, role, and absence timelines.',
      },
      {
        title: 'Income Record Assessment',
        detail:
          'Highlights alignment or variance between claimed earnings and authorized employer confirmation.',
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
    category: 'Verification & Records',
    icon: 'document',
    tagline:
      'Primary-source authentication of official certificates, medical/hospital bills, police filings, and supporting claim exhibits.',
    introduction:
      'Digitally altered invoices, backdated certificates, and mismatched statutory filings pose significant leakage risks across every insurance line. We authenticate submitted documents directly with issuing offices, registries, and authorized institutions.',
    authorizationNotice:
      'All document authentications use lawful verification channels and valid authorizations—never unauthorized scraping or restricted system intrusion.',
    purpose: [
      'Confirm whether submitted certificates, bills, and statutory records were genuinely issued by the named authority.',
      'Detect altered dates, forged signatures, mismatched serial numbers, or fabricated letterheads.',
      'Provide claims and legal teams with clear documentary provenance before adjudication.',
    ],
    scope: [
      'Medical bills, discharge summaries, and diagnostic receipts (with valid authorization).',
      'Municipal birth/death certificates, police FIR/inquest copies, and driving licenses.',
      'Repair invoices, salary certificates, and commercial vendor documentation.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Submission & Anomaly Screening',
        description:
          'Inspect document formatting, serial numbers, issuing authority details, and date consistency.',
      },
      {
        step: '02',
        title: 'Issuing-Source Routing',
        description:
          'Identify the primary registry, municipal office, hospital desk, or commercial issuer responsible for the record.',
      },
      {
        step: '03',
        title: 'Authorized Authentication',
        description:
          'Verify document issuance and key particulars through official public portals or in-person authorized confirmation.',
      },
      {
        step: '04',
        title: 'Provenance & Variance Reporting',
        description:
          'Document exact confirmation status and highlight any altered or unverified particulars.',
      },
    ],
    verificationPoints: [
      'Issuing authority existence and official seal/format consistency',
      'Serial, registration, or invoice number cross-checking at primary source',
      'Date, stamp, and signatory corroboration',
      'Detection of altered figures, mismatched fonts, or conflicting metadata',
      'Clear documentary confirmation log for claims audit trails',
    ],
    reportingProcess: [
      {
        title: 'Document Verification Schedule',
        detail:
          'Lists each submitted exhibit alongside its verification status (Genuine, Discrepant, or Unconfirmed).',
      },
      {
        title: 'Issuing-Office Attribution',
        detail:
          'Records the verified office, registry reference, and date of confirmation.',
      },
      {
        title: 'Discrepancy Exhibits',
        detail:
          'Clearly annotates specific variances discovered during primary-source review.',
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
