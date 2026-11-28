import { randomInt } from 'node:crypto';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Generates a unique, human-readable enquiry reference number (e.g. ENQ-20261128-K7P4M9).
 */
export function generateEnquiryReference(date = new Date()): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');

  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += ALPHABET[randomInt(0, ALPHABET.length)];
  }

  return `ENQ-${year}${month}${day}-${suffix}`;
}
