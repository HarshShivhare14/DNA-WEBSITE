import { publicEnv } from './env';
import type {
  ApiErrorPayload,
  ApiResponse,
  FaqItem,
  InquiryConfirmation,
  InquiryPayload,
  InvestigationService,
} from '@/types/agency';

const REQUEST_TIMEOUT_MS = 12_000;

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
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${publicEnv.apiUrl}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(init?.headers ?? {}),
      },
      signal: controller.signal,
      ...init,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiClientError(
        'The enquiry service timed out while responding. Please try again in a moment.',
        504,
        'REQUEST_TIMEOUT'
      );
    }

    throw new ApiClientError(
      'Unable to reach the enquiry service right now. Please verify your connection or try again shortly.',
      0,
      'NETWORK_ERROR'
    );
  } finally {
    clearTimeout(timeoutId);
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
      response.status === 503
        ? 'Our enquiry service is temporarily unavailable. Please try again shortly.'
        : response.status === 429
          ? 'Too many enquiries were submitted in a short period. Please wait a few minutes and try again.'
          : response.status >= 500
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

export async function fetchPublicFaqs(): Promise<FaqItem[]> {
  return requestJson<FaqItem[]>('/public/faqs');
}

export async function submitPublicInquiry(
  payload: InquiryPayload
): Promise<InquiryConfirmation> {
  const confirmation = await requestJson<InquiryConfirmation>('/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  if (!confirmation?.id || !confirmation?.referenceNumber) {
    throw new ApiClientError(
      'Enquiry confirmation could not be verified. Please try again or contact us directly.',
      502,
      'UNCONFIRMED_STORAGE'
    );
  }

  return confirmation;
}
