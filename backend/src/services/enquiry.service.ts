import { Prisma } from '@prisma/client';
import { prisma } from '../config/prisma';
import { sendAgencyEnquiryNotification } from './email.service';
import type {
  CreateEnquiryInput,
  EmailNotificationResult,
  StoredEnquiryRecord,
} from '../types/enquiry.types';
import { generateEnquiryReference } from '../utils/referenceGenerator';

export interface EnquiryRepository {
  create(data: CreateEnquiryInput & { referenceNumber: string }): Promise<StoredEnquiryRecord>;
  markNotificationSent(id: string): Promise<void>;
}

export interface EnquiryServiceDeps {
  repository: EnquiryRepository;
  notifyAgency: (payload: {
    referenceNumber: string;
    serviceInterest: string;
    fullName: string;
    organization: string;
    email: string;
    phone: string;
    city: string;
    message: string;
    submittedAtIso: string;
  }) => Promise<EmailNotificationResult>;
  generateReference?: () => string;
}

const defaultRepository: EnquiryRepository = {
  async create(data) {
    return prisma.enquiry.create({
      data: {
        referenceNumber: data.referenceNumber,
        serviceInterest: data.serviceInterest,
        fullName: data.fullName,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        city: data.city,
        message: data.message,
        consentGiven: data.consentGiven,
      },
      select: {
        id: true,
        referenceNumber: true,
        serviceInterest: true,
        fullName: true,
        organization: true,
        email: true,
        phone: true,
        city: true,
        createdAt: true,
        emailNotificationSent: true,
      },
    });
  },
  async markNotificationSent(id) {
    await prisma.enquiry.update({
      where: { id },
      data: { emailNotificationSent: true },
    });
  },
};

function isUniqueViolation(err: unknown): boolean {
  return err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002';
}

export function createEnquiryService(deps: EnquiryServiceDeps) {
  const getReference = deps.generateReference ?? generateEnquiryReference;

  return {
    async submitEnquiry(input: CreateEnquiryInput): Promise<StoredEnquiryRecord> {
      let created: StoredEnquiryRecord | null = null;
      const maxAttempts = 3;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        const referenceNumber = getReference();
        try {
          created = await deps.repository.create({
            ...input,
            referenceNumber,
          });
          break;
        } catch (error) {
          if (isUniqueViolation(error) && attempt < maxAttempts) {
            continue;
          }
          throw error;
        }
      }

      if (!created) {
        throw new Error('Failed to generate a unique enquiry reference number.');
      }

      const notificationResult = await deps.notifyAgency({
        referenceNumber: created.referenceNumber,
        serviceInterest: created.serviceInterest,
        fullName: created.fullName,
        organization: created.organization,
        email: created.email,
        phone: created.phone,
        city: created.city,
        message: input.message,
        submittedAtIso: created.createdAt.toISOString(),
      });

      if (notificationResult.sent) {
        try {
          await deps.repository.markNotificationSent(created.id);
          created = { ...created, emailNotificationSent: true };
        } catch (updateErr) {
          console.error(
            `Failed to update emailNotificationSent for ${created.referenceNumber}:`,
            updateErr instanceof Error ? updateErr.message : updateErr
          );
        }
      }

      return created;
    },
  };
}

export const enquiryService = createEnquiryService({
  repository: defaultRepository,
  notifyAgency: sendAgencyEnquiryNotification,
});
