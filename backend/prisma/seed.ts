import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const services = [
    {
      slug: 'insurance-fraud-investigation',
      title: 'Insurance Fraud Investigation',
      summary:
        'Objective field verification, timeline reconstruction, and evidentiary reporting for suspected staged, exaggerated, or fabricated claims.',
      description:
        'Comprehensive Special Investigation Unit (SIU) support across auto, property, casualty, and commercial lines. Licensed investigators verify scene facts, interview witnesses, validate documentation, and deliver court-ready evidentiary reports.',
      category: 'SIU & Fraud',
      highlights: [
        'Recorded witness and claimant statements',
        'Scene reconstruction and metadata verification',
        'Admissible evidentiary documentation',
      ],
      sortOrder: 1,
    },
    {
      slug: 'surveillance-and-activity-checks',
      title: 'Surveillance & Activity Verification',
      summary:
        'Lawful, discreet field observation and activity documentation for bodily injury, disability, and workers’ compensation claims.',
      description:
        'Discreet, licensed surveillance operations conducted in strict compliance with statutory privacy rules. High-resolution time-stamped visual documentation paired with objective daily activity logs.',
      category: 'Field Operations',
      highlights: [
        'Time-stamped video and photographic documentation',
        'Compliance-first lawful field protocols',
        'Objective activity correlation summaries',
      ],
      sortOrder: 2,
    },
    {
      slug: 'background-and-asset-due-diligence',
      title: 'Background & Asset Verification',
      summary:
        'Deep-dive corporate, litigation, and asset intelligence to inform claim valuation, subrogation potential, and litigation strategy.',
      description:
        'Structured intelligence gathering across public records, corporate registries, regulatory filings, and litigation histories to uncover undisclosed affiliations, prior claims, or recoverable assets.',
      category: 'Intelligence & Subrogation',
      highlights: [
        'Corporate entity and beneficial ownership mapping',
        'Prior litigation and regulatory history checks',
        'Subrogation recoverability assessments',
      ],
      sortOrder: 3,
    },
    {
      slug: 'medical-and-disability-verification',
      title: 'Medical & Disability Claim Audits',
      summary:
        'Independent verification of provider credentials, billing consistency, and functional claim representations.',
      description:
        'Detailed verification of treatment facilities, clinic legitimacy, billing patterns, and independent factual corroboration to protect insurers and third-party administrators against systemic abuse.',
      category: 'SIU & Fraud',
      highlights: [
        'Clinic and provider site inspections',
        'Documentation authenticity checks',
        'Pattern and referral network analysis',
      ],
      sortOrder: 4,
    },
  ];

  for (const service of services) {
    await prisma.investigationService.upsert({
      where: { slug: service.slug },
      update: service,
      create: service,
    });
  }

  const caseStudies = [
    {
      slug: 'staged-commercial-fleet-collision-audit',
      title: 'Multi-Vehicle Commercial Fleet Collision Verification',
      sector: 'Commercial Auto Insurance',
      challenge:
        'Four coordinated injury and cargo loss claims arose from a single low-speed urban intersection incident with conflicting witness statements.',
      approach:
        'Investigators conducted scene canvassing, obtained municipal intersection footage, verified repair estimates against impact physics, and interviewed non-party witnesses.',
      outcome:
        'Evidentiary discrepancies established pre-existing vehicle damage and inconsistent occupant presence, preventing an estimated $420,000 in improper payouts.',
    },
    {
      slug: 'long-term-disability-activity-corroboration',
      title: 'Long-Term Disability Functional Activity Review',
      sector: 'Disability & Workers’ Compensation',
      challenge:
        'A claimant reported complete inability to stand or lift more than five pounds while anonymous tips suggested active commercial contracting work.',
      approach:
        'Conducted lawful three-day field verification paired with public business registry checks and time-stamped photographic documentation.',
      outcome:
        'Delivered an objective, courtroom-admissible report enabling the carrier to resolve the claim through formal review without prolonged litigation.',
    },
  ];

  for (const study of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: study.slug },
      update: study,
      create: study,
    });
  }

  const faqs = [
    {
      question: 'Who can retain your claim investigation agency?',
      answer:
        'We work directly with insurance carriers, Special Investigation Units (SIU), third-party administrators (TPAs), defense law firms, self-insured corporations, and municipalities.',
      category: 'Engagement',
      sortOrder: 1,
    },
    {
      question: 'Are your investigation methods compliant and court-admissible?',
      answer:
        'Yes. Every field operation, witness interview, and open-source intelligence review adheres strictly to applicable federal, state, and local privacy laws, chain-of-custody standards, and licensing requirements.',
      category: 'Compliance',
      sortOrder: 2,
    },
    {
      question: 'How quickly can an investigation be initiated after an inquiry?',
      answer:
        'Standard assignments are scoped within one business day. Urgent preservation, scene canvassing, or time-sensitive surveillance requests receive immediate triage.',
      category: 'Turnaround',
      sortOrder: 3,
    },
  ];

  const existingFaqs = await prisma.faq.count();
  if (existingFaqs === 0) {
    await prisma.faq.createMany({ data: faqs });
  }

  console.log('Seeded public claim investigation agency content successfully.');
}

main()
  .catch((error) => {
    console.error('Failed to seed database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
