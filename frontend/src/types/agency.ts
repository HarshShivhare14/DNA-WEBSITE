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
  claimType?: string;
  jurisdiction?: string;
  urgency?: 'standard' | 'priority' | 'urgent';
  message: string;
  consentGiven: true;
}

export interface InquiryConfirmation {
  id: string;
  serviceInterest: string;
  urgency: string;
  createdAt: string;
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
