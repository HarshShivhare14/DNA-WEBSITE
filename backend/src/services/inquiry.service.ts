import { z } from 'zod';
import { prisma } from '../config/prisma';

export const createInquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  organization: z.string().trim().max(150).optional(),
  email: z.string().trim().email('Valid work email is required').max(180),
  phone: z.string().trim().max(40).optional(),
  serviceInterest: z.string().trim().min(2, 'Service interest is required').max(120),
  claimType: z.string().trim().max(120).optional(),
  city: z.string().trim().max(120).optional(),
  jurisdiction: z.string().trim().max(120).optional(),
  urgency: z.enum(['standard', 'priority', 'urgent']).default('standard'),
  message: z.string().trim().min(10, 'Please provide brief details about your inquiry').max(3000),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: 'Privacy acknowledgment is required' }),
  }),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export async function createInquiry(input: CreateInquiryInput) {
  return prisma.inquiry.create({
    data: {
      fullName: input.fullName,
      organization: input.organization || null,
      email: input.email,
      phone: input.phone || null,
      serviceInterest: input.serviceInterest,
      claimType: input.claimType || null,
      jurisdiction: input.jurisdiction || input.city || null,
      urgency: input.urgency,
      message: input.message,
      consentGiven: input.consentGiven,
    },
    select: {
      id: true,
      serviceInterest: true,
      urgency: true,
      createdAt: true,
    },
  });
}
