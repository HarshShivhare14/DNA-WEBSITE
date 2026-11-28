import { publicEnv } from './env';
import type {
  ApiErrorPayload,
  ApiResponse,
  CaseStudy,
  FaqItem,
  InquiryConfirmation,
  InquiryPayload,
  InvestigationService,
} from '@/types/agency';

export class ApiClientError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly fieldErrors?: Record<string, string[] | undefined>;

  constructor(
    message: string,
    statusCode: number,
    code = 'API_ERROR',
    fieldErrors?: Record<string, string[] | undefined>
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${publicEnv.apiUrl}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
      ...init,
    });
  } catch {
    throw new ApiClientError(
      'Unable to reach the enquiry service right now. Please verify your connection or try again shortly.',
      0,
      'NETWORK_ERROR'
    );
  }

  let parsedBody: ApiResponse<T> | ApiErrorPayload | null = null;
  try {
    parsedBody = (await response.json()) as ApiResponse<T> | ApiErrorPayload;
  } catch {
    parsedBody = null;
  }

  if (!response.ok || !parsedBody || !parsedBody.success) {
    const errorPayload = parsedBody && !parsedBody.success ? parsedBody.error : undefined;
    const fallbackMessage =
      response.status >= 500
        ? 'The server encountered an error while processing your enquiry. Please try again shortly.'
        : 'Please review the highlighted fields and try again.';

    throw new ApiClientError(
      errorPayload?.message ?? fallbackMessage,
      response.status,
      errorPayload?.code ?? 'REQUEST_FAILED',
      errorPayload?.details
    );
  }

  return parsedBody.data;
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
): Promise<InquiryConfirmation> {
  return requestJson<InquiryConfirmation>('/inquiries', {
    method: 'POST',
    body: JSON.stringify({
      ...payload,
      jurisdiction: payload.jurisdiction ?? payload.city,
      urgency: payload.urgency ?? 'standard',
    }),
  });
}
