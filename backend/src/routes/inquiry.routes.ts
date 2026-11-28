import { Router } from 'express';
import { submitInquiry } from '../controllers/inquiry.controller';
import { validateBody } from '../middleware/validateRequest';
import { createInquirySchema } from '../services/inquiry.service';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.post('/', validateBody(createInquirySchema), asyncHandler(submitInquiry));

export default router;
