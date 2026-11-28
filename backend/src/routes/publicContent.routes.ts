import { Router } from 'express';
import {
  getCaseStudies,
  getFaqs,
  getServiceBySlug,
  getServices,
} from '../controllers/publicContent.controller';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/services', asyncHandler(getServices));
router.get('/services/:slug', asyncHandler(getServiceBySlug));
router.get('/case-studies', asyncHandler(getCaseStudies));
router.get('/faqs', asyncHandler(getFaqs));

export default router;
