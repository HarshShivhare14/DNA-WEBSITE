export interface InvestigationService {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description?: string;
  category: string;
  highlights: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  sector: string;
  challenge: string;
  approach: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface InquiryPayload {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  city: string;
  serviceInterest: string;
  message: string;
  consentGiven: true;
}

export interface InquiryConfirmation {
  id: string;
  referenceNumber: string;
  serviceInterest: string;
  createdAt: string;
  notificationSent: boolean;
}

export interface ApiResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiErrorPayload {
  success: false;
  error?: {
    code?: string;
    message?: string;
    details?: Record<string, string[] | undefined>;
  };
}
