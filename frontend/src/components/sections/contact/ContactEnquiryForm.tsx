'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  RotateCcw,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { ApiClientError, submitPublicInquiry } from '@/lib/api';
import { cn } from '@/lib/cn';
import { enquiryFormSchema, type EnquiryFormValues } from '@/lib/validation/enquirySchema';
import type { InquiryConfirmation } from '@/types/agency';

interface ContactEnquiryFormProps {
  serviceOptions: Array<{ slug: string; title: string }>;
}

const inputBaseClasses =
  'mt-1.5 w-full rounded-[var(--radius-control)] border bg-surface/65 px-3.5 py-2.5 text-sm text-navy placeholder:text-ink-muted transition focus:bg-white focus:outline-none focus:ring-2';

function getInputClasses(hasError: boolean) {
  return cn(
    inputBaseClasses,
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
      : 'border-border-subtle focus:border-royal focus:ring-royal/20'
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600" role="alert">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

export function ContactEnquiryForm({ serviceOptions }: ContactEnquiryFormProps) {
  const [isPending, setIsPending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<InquiryConfirmation | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    mode: 'onBlur',
    defaultValues: {
      serviceInterest: serviceOptions[0]?.title ?? 'Medical Claim Investigation',
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      city: '',
      message: '',
      consentGiven: false,
    },
  });

  async function onSubmit(values: EnquiryFormValues) {
    if (isPending || isSubmitting || confirmation) {
      return;
    }

    setIsPending(true);
    setServerError(null);

    try {
      const confirmed = await submitPublicInquiry({
        serviceInterest: values.serviceInterest,
        fullName: values.fullName,
        organization: values.organization,
        email: values.email,
        phone: values.phone,
        city: values.city,
        message: values.message,
        consentGiven: true,
      });

      setConfirmation(confirmed);
    } catch (error) {
      if (error instanceof ApiClientError) {
        if (error.fieldErrors) {
          const validFields: Array<keyof EnquiryFormValues> = [
            'serviceInterest',
            'fullName',
            'organization',
            'email',
            'phone',
            'city',
            'message',
            'consentGiven',
          ];
          for (const field of validFields) {
            const messages = error.fieldErrors[field];
            if (messages && messages[0]) {
              setError(field, { type: 'server', message: messages[0] });
            }
          }
        }
        setServerError(error.message);
      } else {
        setServerError(
          'An unexpected error occurred while submitting your enquiry. Please try again.'
        );
      }
    } finally {
      setIsPending(false);
    }
  }

  function handleResetForNewEnquiry() {
    setConfirmation(null);
    setServerError(null);
    reset();
  }

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-white p-7 shadow-[var(--shadow-card)] sm:p-9"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-navy">
              Enquiry Confirmed &amp; Logged
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Thank you. Your enquiry for{' '}
              <span className="font-semibold text-navy">{confirmation.serviceInterest}</span> has
              been received by our intake desk. An investigative coordinator will review scope and
              authorisation requirements and respond via your work contact details.
            </p>
            <div className="rounded-xl border border-border-subtle bg-surface px-4 py-3 font-mono text-xs text-ink-secondary">
              Reference Number:{' '}
              <span className="font-semibold text-navy">{confirmation.referenceNumber}</span>
            </div>
            <div className="pt-2">
              <Button
                type="button"
                variant="outline-dark"
                size="sm"
                onClick={handleResetForNewEnquiry}
              >
                <RotateCcw className="h-4 w-4" />
                <span>Submit Another Enquiry</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-busy={isSubmitting}
      className="space-y-6 rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-5">
        <div>
          <h2 className="font-heading text-xl font-bold text-navy">Business Enquiry Form</h2>
          <p className="mt-1 text-xs text-ink-muted">
            For authorised insurers, intermediaries, TPAs, corporate risk teams, and institutions.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-royal/20 bg-royal/10 px-3 py-1 text-xs font-semibold text-royal">
          <Lock className="h-3.5 w-3.5" />
          <span>Confidential Intake</span>
        </span>
      </div>

      {/* Data Minimization Reminder */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <span>
          Do not enter sensitive medical records, policy numbers, or private claimant identifiers
          in this form. Detailed files are exchanged only after formal authorisation.
        </span>
      </div>

      {/* Service Selection */}
      <div>
        <label htmlFor="enquiry-service" className="block text-sm font-medium text-navy">
          Investigation Service <span className="text-red-600">*</span>
        </label>
        <div className="relative">
          <select
            id="enquiry-service"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.serviceInterest)}
            aria-describedby={errors.serviceInterest ? 'enquiry-service-error' : undefined}
            className={cn(getInputClasses(Boolean(errors.serviceInterest)), 'appearance-none pr-10 cursor-pointer')}
            {...register('serviceInterest')}
          >
            {serviceOptions.map((option) => (
              <option key={option.slug} value={option.title}>
                {option.title}
              </option>
            ))}
            <option value="General / Multi-Service Enquiry">General / Multi-Service Enquiry</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 mt-0.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
          />
        </div>
        <FieldError id="enquiry-service-error" message={errors.serviceInterest?.message} />
      </div>

      {/* Full Name & Organisation */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-full-name" className="block text-sm font-medium text-navy">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-full-name"
            type="text"
            autoComplete="name"
            disabled={isSubmitting}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'enquiry-full-name-error' : undefined}
            className={getInputClasses(Boolean(errors.fullName))}
            {...register('fullName')}
          />
          <FieldError id="enquiry-full-name-error" message={errors.fullName?.message} />
        </div>

        <div>
          <label htmlFor="enquiry-organization" className="block text-sm font-medium text-navy">
            Organisation Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-organization"
            type="text"
            autoComplete="organization"
            disabled={isSubmitting}
            placeholder="Insurer, TPA, or Organisation"
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={errors.organization ? 'enquiry-organization-error' : undefined}
            className={getInputClasses(Boolean(errors.organization))}
            {...register('organization')}
          />
          <FieldError id="enquiry-organization-error" message={errors.organization?.message} />
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-navy">
            Work Email <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            disabled={isSubmitting}
            placeholder="name@organisation.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
            className={getInputClasses(Boolean(errors.email))}
            {...register('email')}
          />
          <FieldError id="enquiry-email-error" message={errors.email?.message} />
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-sm font-medium text-navy">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            disabled={isSubmitting}
            placeholder="+91 98000 00000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
            className={getInputClasses(Boolean(errors.phone))}
            {...register('phone')}
          />
          <FieldError id="enquiry-phone-error" message={errors.phone?.message} />
        </div>
      </div>

      {/* City */}
      <div>
        <label htmlFor="enquiry-city" className="block text-sm font-medium text-navy">
          City / Verification Jurisdiction <span className="text-red-600">*</span>
        </label>
        <input
          id="enquiry-city"
          type="text"
          autoComplete="address-level2"
          disabled={isSubmitting}
          placeholder="City or district where verification is required"
          aria-invalid={Boolean(errors.city)}
          aria-describedby={errors.city ? 'enquiry-city-error' : undefined}
          className={getInputClasses(Boolean(errors.city))}
          {...register('city')}
        />
        <FieldError id="enquiry-city-error" message={errors.city?.message} />
      </div>

      {/* Enquiry Message */}
      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-medium text-navy">
          Enquiry Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          disabled={isSubmitting}
          placeholder="Briefly outline the verification scope, claim category, and preferred timeline without sensitive personal or medical records."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
          className={getInputClasses(Boolean(errors.message))}
          {...register('message')}
        />
        <FieldError id="enquiry-message-error" message={errors.message?.message} />
      </div>

      {/* Privacy Consent Checkbox */}
      <div>
        <label htmlFor="enquiry-consent" className="flex items-start gap-3 text-xs leading-relaxed text-ink-secondary cursor-pointer">
          <input
            id="enquiry-consent"
            type="checkbox"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.consentGiven)}
            aria-describedby={errors.consentGiven ? 'enquiry-consent-error' : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-subtle accent-royal focus:ring-royal"
            {...register('consentGiven')}
          />
          <span>
            I confirm this is a legitimate business enquiry on behalf of an authorised organisation,
            consent to confidential contact regarding this enquiry, and have omitted unnecessary
            sensitive personal or medical records. <span className="text-red-600">*</span>
          </span>
        </label>
        <FieldError id="enquiry-consent-error" message={errors.consentGiven?.message} />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting || isPending}
          className="w-full sm:w-auto"
        >
          {isSubmitting || isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Business Enquiry</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
