import { publicEnv } from './env';
import type {
  ApiResponse,
  CaseStudy,
  FaqItem,
  InquiryPayload,
  InvestigationService,
} from '@/types/agency';

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${publicEnv.apiUrl}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const payload = (await response.json()) as ApiResponse<T>;
  return payload.data;
}

export async function fetchPublicServices(): Promise<InvestigationService[]> {
  return requestJson<InvestigationService[]>('/public/services');
}

export async function fetchPublicCaseStudies(): Promise<CaseStudy[]> {
  return requestJson<CaseStudy[]>('/public/case-studies');
}

export async function fetchPublicFaqs(): Promise<FaqItem[]> {
  return requestJson<FaqItem[]>('/public/faqs');
}

export async function submitPublicInquiry(
  payload: InquiryPayload
): Promise<{ id: string; serviceInterest: string; urgency: string; createdAt: string }> {
  return requestJson('/inquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
