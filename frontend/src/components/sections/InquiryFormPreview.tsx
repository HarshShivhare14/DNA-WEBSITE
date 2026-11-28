'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import { Button } from '@/components/ui';
import { submitPublicInquiry } from '@/lib/api';

const fieldClasses =
  'mt-1.5 w-full rounded-[var(--radius-control)] border border-border-subtle bg-surface/60 px-3.5 py-2.5 text-sm text-navy placeholder:text-ink-muted transition focus:border-royal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20';

export function InquiryFormPreview() {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Insurance Fraud Investigation');
  const [urgency, setUrgency] = useState<'standard' | 'priority' | 'urgent'>('standard');
  const [message, setMessage] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consentGiven) {
      setStatus('error');
      setErrorText('Please confirm the confidentiality acknowledgment.');
      return;
    }

    setStatus('submitting');
    setErrorText('');

    try {
      await submitPublicInquiry({
        fullName,
        organization: organization || undefined,
        email,
        serviceInterest,
        urgency,
        message,
        consentGiven: true,
      });
      setStatus('success');
      setFullName('');
      setOrganization('');
      setEmail('');
      setMessage('');
      setConsentGiven(false);
    } catch {
      setStatus('error');
      setErrorText('Unable to submit inquiry right now. Ensure the backend API is running.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-border-subtle pb-4">
        <div>
          <h2 className="font-heading text-lg font-bold text-navy">Confidential Intake Brief</h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            Direct routing to an investigative director within one business day.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-royal/20 bg-royal/10 px-3 py-1 text-xs font-semibold text-royal">
          <Lock className="h-3.5 w-3.5" />
          Encrypted
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          Full Name
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jordan Vance"
            className={fieldClasses}
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          Organization / Carrier
          <input
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Insurer, TPA, or Law Firm"
            className={fieldClasses}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          Work Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="claims@carrier.com"
            className={fieldClasses}
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          Practice Area
          <select
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className={fieldClasses}
          >
            <option value="Insurance Fraud Investigation">Insurance Fraud Investigation</option>
            <option value="Surveillance & Activity Verification">
              Surveillance &amp; Activity Verification
            </option>
            <option value="Background & Asset Verification">
              Background &amp; Asset Verification
            </option>
            <option value="Medical & Disability Claim Audits">
              Medical &amp; Disability Claim Audits
            </option>
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-navy">
        Response Priority
        <select
          value={urgency}
          onChange={(e) => setUrgency(e.target.value as 'standard' | 'priority' | 'urgent')}
          className={fieldClasses}
        >
          <option value="standard">Standard (1 business day)</option>
          <option value="priority">Priority (Same day)</option>
          <option value="urgent">Urgent Field Preservation</option>
        </select>
      </label>

      <label className="block text-sm font-medium text-navy">
        Assignment Brief
        <textarea
          required
          minLength={10}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Outline the jurisdiction, claim type, and verification objectives without sensitive PII."
          className={fieldClasses}
        />
      </label>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary">
        <input
          type="checkbox"
          checked={consentGiven}
          onChange={(e) => setConsentGiven(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border-subtle text-royal focus:ring-royal"
        />
        <span>
          I confirm this is a legitimate professional inquiry and acknowledge confidential intake
          handling.
        </span>
      </label>

      {status === 'error' && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700" role="alert">
          {errorText}
        </p>
      )}

      {status === 'success' && (
        <p
          className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800"
          role="status"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Inquiry recorded. An investigative director will respond promptly.
        </p>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={status === 'submitting'} className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        <span>{status === 'submitting' ? 'Submitting...' : 'Submit Confidential Inquiry'}</span>
      </Button>
    </form>
  );
}
