import { Router } from 'express';
import type { enquiryService as defaultEnquiryService } from '../services/enquiry.service';
import { createEnquiryRouter } from './enquiry.routes';
import healthRoutes from './health.routes';
import publicContentRoutes from './publicContent.routes';

export function createApiV1Router(options?: {
  enquiryService?: typeof defaultEnquiryService;
}) {
  const router = Router();

  router.get('/', (_req, res) => {
    res.status(200).json({
      success: true,
      data: {
        version: 'v1',
        endpoints: {
          health: '/api/v1/health',
          enquiries: 'POST /api/v1/enquiries',
          services: 'GET /api/v1/public/services',
          faqs: 'GET /api/v1/public/faqs',
        },
      },
    });
  });

  router.use('/health', healthRoutes);
  router.use('/enquiries', createEnquiryRouter(options?.enquiryService));
  router.use('/public', publicContentRoutes);

  return router;
}

export default createApiV1Router();
