import type { Request, Response } from 'express';
import { createInquiry, type CreateInquiryInput } from '../services/inquiry.service';

export async function submitInquiry(req: Request, res: Response): Promise<void> {
  const payload = req.body as CreateInquiryInput;
  const created = await createInquiry(payload);

  res.status(201).json({
    success: true,
    message: 'Your confidential inquiry has been received.',
    data: created,
  });
}
