import type { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import {
  getPublishedServiceBySlug,
  listPublishedCaseStudies,
  listPublishedFaqs,
  listPublishedServices,
} from '../services/publicContent.service';

export async function getServices(_req: Request, res: Response): Promise<void> {
  const services = await listPublishedServices();
  res.status(200).json({ success: true, data: services });
}

export async function getServiceBySlug(req: Request, res: Response): Promise<void> {
  const slug = req.params.slug;
  if (!slug) {
    throw new AppError(400, 'INVALID_SLUG', 'Service slug is required.');
  }

  const service = await getPublishedServiceBySlug(slug);
  if (!service) {
    throw new AppError(404, 'SERVICE_NOT_FOUND', 'Investigation service not found.');
  }

  res.status(200).json({ success: true, data: service });
}

export async function getCaseStudies(_req: Request, res: Response): Promise<void> {
  const caseStudies = await listPublishedCaseStudies();
  res.status(200).json({ success: true, data: caseStudies });
}

export async function getFaqs(_req: Request, res: Response): Promise<void> {
  const faqs = await listPublishedFaqs();
  res.status(200).json({ success: true, data: faqs });
}
