import { Router } from 'express';
import { createEnquiryController } from '../controllers/enquiry.controller';
import { enquiryRateLimiter } from '../middleware/rateLimiter';
import { validateBody } from '../middleware/validateRequest';
import type { enquiryService as defaultEnquiryService } from '../services/enquiry.service';
import { asyncHandler } from '../utils/asyncHandler';
import { createEnquirySchema } from '../validators/enquiry.validator';

export function createEnquiryRouter(service?: typeof defaultEnquiryService) {
  const router = Router();
  const controller = createEnquiryController(service);

  router.post(
    '/',
    enquiryRateLimiter,
    validateBody(createEnquirySchema),
    asyncHandler((req, res) => controller.submitEnquiry(req, res))
  );

  return router;
}

export default createEnquiryRouter();
