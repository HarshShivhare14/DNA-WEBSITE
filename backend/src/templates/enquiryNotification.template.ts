import { escapeHtml } from '../utils/sanitize';

export interface EnquiryEmailTemplateData {
  agencyName: string;
  referenceNumber: string;
  serviceInterest: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  city: string;
  message: string;
  submittedAtIso: string;
}

export function buildEnquiryNotificationEmail(data: EnquiryEmailTemplateData): {
  subject: string;
  text: string;
  html: string;
} {
  const subject = `[${data.referenceNumber}] New Business Enquiry — ${data.serviceInterest}`;

  const text = [
    `${data.agencyName} — New Business Enquiry`,
    `Reference Number: ${data.referenceNumber}`,
    `Submitted At (UTC): ${data.submittedAtIso}`,
    '',
    `Service Requested: ${data.serviceInterest}`,
    `Full Name: ${data.fullName}`,
    `Organisation: ${data.organization}`,
    `Work Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `City / Jurisdiction: ${data.city}`,
    '',
    'Enquiry Message:',
    data.message,
  ].join('\n');

  const safe = {
    agencyName: escapeHtml(data.agencyName),
    referenceNumber: escapeHtml(data.referenceNumber),
    serviceInterest: escapeHtml(data.serviceInterest),
    fullName: escapeHtml(data.fullName),
    organization: escapeHtml(data.organization),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone),
    city: escapeHtml(data.city),
    message: escapeHtml(data.message).replace(/\n/g, '<br />'),
    submittedAtIso: escapeHtml(data.submittedAtIso),
  };

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f5f8fc;font-family:Arial,Helvetica,sans-serif;color:#07172b;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e1e8f2;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background:#07172b;padding:24px 28px;color:#ffffff;">
          <p style="margin:0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#00c8ff;font-weight:bold;">
            ${safe.agencyName}
          </p>
          <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;">
            New Business Enquiry Received
          </h1>
          <p style="margin:6px 0 0;font-size:13px;color:#cbd5e1;">
            Reference: <strong style="color:#ffffff;">${safe.referenceNumber}</strong>
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table width="100%" cellpadding="6" cellspacing="0" style="font-size:14px;border-collapse:collapse;">
            <tr>
              <td style="width:170px;color:#64748b;font-weight:bold;">Service Interest</td>
              <td style="color:#07172b;">${safe.serviceInterest}</td>
            </tr>
            <tr>
              <td style="color:#64748b;font-weight:bold;">Full Name</td>
              <td style="color:#07172b;">${safe.fullName}</td>
            </tr>
            <tr>
              <td style="color:#64748b;font-weight:bold;">Organisation</td>
              <td style="color:#07172b;">${safe.organization}</td>
            </tr>
            <tr>
              <td style="color:#64748b;font-weight:bold;">Work Email</td>
              <td style="color:#155eef;">${safe.email}</td>
            </tr>
            <tr>
              <td style="color:#64748b;font-weight:bold;">Phone</td>
              <td style="color:#07172b;">${safe.phone}</td>
            </tr>
            <tr>
              <td style="color:#64748b;font-weight:bold;">City / Jurisdiction</td>
              <td style="color:#07172b;">${safe.city}</td>
            </tr>
            <tr>
              <td style="color:#64748b;font-weight:bold;">Submitted (UTC)</td>
              <td style="color:#07172b;">${safe.submittedAtIso}</td>
            </tr>
          </table>
          <div style="margin-top:20px;padding:16px;background:#f5f8fc;border:1px solid #e1e8f2;border-radius:8px;">
            <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#64748b;font-weight:bold;">
              Enquiry Message
            </p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#07172b;">
              ${safe.message}
            </p>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  return { subject, text, html };
}
