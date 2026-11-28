import type { Request, Response } from 'express';
import { enquiryService } from '../services/enquiry.service';
import type { CreateEnquiryInput } from '../types/enquiry.types';

export function createEnquiryController(service: typeof enquiryService = enquiryService) {
  return {
    async submitEnquiry(req: Request, res: Response): Promise<void> {
      const payload = req.body as CreateEnquiryInput;
      const stored = await service.submitEnquiry(payload);

      res.status(201).json({
        success: true,
        message: 'Your confidential enquiry has been received.',
        data: {
          id: stored.id,
          referenceNumber: stored.referenceNumber,
          serviceInterest: stored.serviceInterest,
          createdAt: stored.createdAt.toISOString(),
          notificationSent: stored.emailNotificationSent,
        },
      });
    },
  };
}

export const enquiryController = createEnquiryController();
