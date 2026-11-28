import { Router } from 'express';
import healthRoutes from './health.routes';
import inquiryRoutes from './inquiry.routes';
import publicContentRoutes from './publicContent.routes';

const router = Router();

router.use('/health', healthRoutes);
router.use('/inquiries', inquiryRoutes);
router.use('/public', publicContentRoutes);

export default router;
