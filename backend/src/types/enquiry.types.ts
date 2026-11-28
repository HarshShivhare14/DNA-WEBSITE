export interface CreateEnquiryInput {
  serviceInterest: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  city: string;
  message: string;
  consentGiven: true;
}

export interface StoredEnquiryRecord {
  id: string;
  referenceNumber: string;
  serviceInterest: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  city: string;
  createdAt: Date;
  emailNotificationSent: boolean;
}

export interface EmailNotificationResult {
  sent: boolean;
  reason?: string;
}
