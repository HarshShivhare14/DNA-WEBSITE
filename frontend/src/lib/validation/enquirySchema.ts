import { z } from 'zod';

export const enquiryFormSchema = z.object({
  serviceInterest: z
    .string()
    .trim()
    .min(2, 'Please select the investigation service you are enquiring about.'),
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Full name cannot exceed 120 characters.'),
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your organisation or company name.')
    .max(150, 'Organisation name cannot exceed 150 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Work email address is required.')
    .email('Please enter a valid work email address.')
    .max(180, 'Email address cannot exceed 180 characters.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid contact phone number.')
    .max(30, 'Phone number cannot exceed 30 characters.')
    .regex(/^[+\d\s().-]+$/, 'Phone number may only contain digits, spaces, +, -, and parentheses.'),
  city: z
    .string()
    .trim()
    .min(2, 'Please enter the city or jurisdiction for the assignment.')
    .max(120, 'City name cannot exceed 120 characters.'),
  message: z
    .string()
    .trim()
    .min(15, 'Please provide a brief non-sensitive summary (at least 15 characters).')
    .max(2500, 'Enquiry message cannot exceed 2,500 characters.'),
  consentGiven: z.boolean().refine((val) => val === true, {
    message: 'You must acknowledge the privacy and confidentiality notice before submitting.',
  }),
});

export type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;
