import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const services = [
    {
      slug: 'medical-claim-investigation',
      title: 'Medical Claim Investigation',
      summary:
        'Authorized verification of patient identity, hospital admissions, IPD/OPD records, treatment timelines, and medical billing.',
      description:
        'Comprehensive verification conducted strictly under valid client or claimant authorizations across health and personal accident claims.',
      category: 'Health & Life',
      highlights: [
        'Patient identity and admission verification',
        'Authorized IPD/OPD and discharge checks',
        'Itemized medical bill verification',
      ],
      sortOrder: 1,
    },
    {
      slug: 'hospital-verification',
      title: 'Hospital Verification',
      summary:
        'On-site facility inspections confirming hospital infrastructure, clinical capability, and registration details.',
      description:
        'Physical site checks verifying premises existence, bed strength, ICU/OT availability, and administrative billing practices.',
      category: 'Health & Life',
      highlights: [
        'Premises and signage verification',
        'ICU/OT and bed capacity checks',
        'Treating practitioner credential checks',
      ],
      sortOrder: 2,
    },
    {
      slug: 'motor-claim-investigation',
      title: 'Motor Claim Investigation',
      summary:
        'Field verification of motor accident circumstances, vehicle damage, driver identity, vehicle documentation, and witnesses.',
      description:
        'Objective own-damage and third-party claim verification combining workshop inspections with spot canvassing.',
      category: 'Motor & Field',
      highlights: [
        'Accident circumstance verification',
        'Driver and vehicle document checks',
        'Witness information corroboration',
      ],
      sortOrder: 3,
    },
    {
      slug: 'death-claim-investigation',
      title: 'Death Claim Investigation',
      summary:
        'Respectful, authorized verification of death documentation, hospital information, medical history, and loss circumstances.',
      description:
        'Discreet primary-source verification supporting early-duration life and accidental death claim reviews.',
      category: 'Health & Life',
      highlights: [
        'Available death documentation checks',
        'Authorized hospital & medical verification',
        'Objective circumstance corroboration',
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

  const existingFaqs = await prisma.faq.count();
  if (existingFaqs === 0) {
    await prisma.faq.createMany({
      data: [
        {
          question: 'Who can submit a verification enquiry?',
          answer:
            'We work strictly with insurance companies, licensed intermediaries, Third Party Administrators (TPAs), corporate risk teams, and authorised institutions.',
          category: 'Engagement',
          sortOrder: 1,
        },
        {
          question: 'Are confidential records accessed only with proper authorisation?',
          answer:
            'Yes. Medical, hospital, employment, and personal record checks are conducted strictly pursuant to valid permissions and lawful verification channels.',
          category: 'Compliance',
          sortOrder: 2,
        },
      ],
    });
  }

  console.log('Seeded public claim investigation agency data successfully.');
}

main()
  .catch((error) => {
    console.error('Failed to seed database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
