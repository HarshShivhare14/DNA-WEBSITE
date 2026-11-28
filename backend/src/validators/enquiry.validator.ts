import { z } from 'zod';
import { sanitizeEmail, sanitizeMultiline, sanitizeSingleLine } from '../utils/sanitize';

export const createEnquirySchema = z.object({
  serviceInterest: z
    .string({ required_error: 'Investigation service is required.' })
    .transform(sanitizeSingleLine)
    .pipe(z.string().min(2, 'Please select a valid investigation service.').max(120)),
  fullName: z
    .string({ required_error: 'Full name is required.' })
    .transform(sanitizeSingleLine)
    .pipe(z.string().min(2, 'Full name must be at least 2 characters.').max(120)),
  organization: z
    .string({ required_error: 'Organisation name is required.' })
    .transform(sanitizeSingleLine)
    .pipe(z.string().min(2, 'Organisation name must be at least 2 characters.').max(150)),
  email: z
    .string({ required_error: 'Work email is required.' })
    .transform(sanitizeEmail)
    .pipe(z.string().email('Please provide a valid work email address.').max(180)),
  phone: z
    .string({ required_error: 'Phone number is required.' })
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(7, 'Please provide a valid contact phone number.')
        .max(30)
        .regex(/^[+\d\s().-]+$/, 'Phone number contains invalid characters.')
    ),
  city: z
    .string({ required_error: 'City is required.' })
    .transform(sanitizeSingleLine)
    .pipe(z.string().min(2, 'City must be at least 2 characters.').max(120)),
  message: z
    .string({ required_error: 'Enquiry message is required.' })
    .transform(sanitizeMultiline)
    .pipe(
      z
        .string()
        .min(15, 'Enquiry message must be at least 15 characters.')
        .max(2500, 'Enquiry message cannot exceed 2,500 characters.')
    ),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: 'Privacy and confidentiality consent is required.' }),
  }),
});

export type ValidatedEnquiryPayload = z.infer<typeof createEnquirySchema>;
