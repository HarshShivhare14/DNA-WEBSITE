import { env } from '../config/env';
import { getMailTransporter } from '../config/mailer';
import {
  buildEnquiryNotificationEmail,
  type EnquiryEmailTemplateData,
} from '../templates/enquiryNotification.template';
import type { EmailNotificationResult } from '../types/enquiry.types';

export async function sendAgencyEnquiryNotification(
  payload: Omit<EnquiryEmailTemplateData, 'agencyName'>
): Promise<EmailNotificationResult> {
  const transporter = getMailTransporter();

  if (!transporter) {
    if (env.NODE_ENV !== 'test') {
      console.info(
        `[Mail] SMTP not configured; skipped email notification for ${payload.referenceNumber}.`
      );
    }
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  const emailContent = buildEnquiryNotificationEmail({
    ...payload,
    agencyName: env.AGENCY_NAME,
  });

  try {
    await transporter.sendMail({
      from: env.SMTP_FROM,
      to: env.AGENCY_NOTIFICATION_EMAIL,
      replyTo: payload.email,
      subject: emailContent.subject,
      text: emailContent.text,
      html: emailContent.html,
    });
    return { sent: true };
  } catch (error) {
    console.error(
      `[Mail] Failed to deliver notification for ${payload.referenceNumber}:`,
      error instanceof Error ? error.message : 'Unknown transport error'
    );
    return { sent: false, reason: 'SMTP_DELIVERY_FAILED' };
  }
}
