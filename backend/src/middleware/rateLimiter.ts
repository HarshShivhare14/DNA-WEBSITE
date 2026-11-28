import rateLimit from 'express-rate-limit';
import { env } from '../config/env';

export function createRateLimiter(maxRequests: number, message: string) {
  return rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit: maxRequests,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message,
        },
      });
    },
  });
}

export const apiRateLimiter = createRateLimiter(
  env.RATE_LIMIT_MAX,
  'Too many requests. Please wait before trying again.'
);

export const enquiryRateLimiter = createRateLimiter(
  env.ENQUIRY_RATE_LIMIT_MAX,
  'Too many enquiry submissions from this address. Please try again later.'
);
