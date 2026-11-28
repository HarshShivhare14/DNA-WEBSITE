import type { InvestigationService } from '@/types/agency';

export const fallbackServices: InvestigationService[] = [
  {
    id: 'siu-fraud',
    slug: 'insurance-fraud-investigation',
    title: 'Insurance Fraud Investigation',
    summary:
      'Fact-driven SIU field investigations, scene canvassing, and witness statements for questionable claims.',
    category: 'SIU & Fraud',
    highlights: [
      'Witness and claimant interviews',
      'Scene reconstruction & canvassing',
      'Court-ready evidentiary reports',
    ],
  },
  {
    id: 'surveillance',
    slug: 'surveillance-and-activity-checks',
    title: 'Surveillance & Activity Verification',
    summary:
      'Lawful, discreet field observation and time-stamped documentation for bodily injury and disability claims.',
    category: 'Field Operations',
    highlights: [
      'Time-stamped visual evidence',
      'Strict statutory compliance',
      'Objective activity logs',
    ],
  },
  {
    id: 'due-diligence',
    slug: 'background-and-asset-due-diligence',
    title: 'Background & Asset Verification',
    summary:
      'Corporate, litigation, and subrogation intelligence to support accurate reserve and recovery decisions.',
    category: 'Intelligence & Subrogation',
    highlights: [
      'Entity & ownership verification',
      'Prior claim & litigation review',
      'Asset recoverability analysis',
    ],
  },
];
