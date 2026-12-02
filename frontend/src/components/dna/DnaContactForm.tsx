"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  RotateCcw,
  Send,
  ShieldAlert,
} from "lucide-react";
import { ApiClientError, submitPublicInquiry } from "@/lib/api";
import { cn } from "@/lib/cn";
import { enquiryFormSchema, type EnquiryFormValues } from "@/lib/validation/enquirySchema";
import type { InquiryConfirmation } from "@/types/agency";

interface DnaContactFormProps {
  serviceOptions: Array<{ slug: string; title: string }>;
}

const inputBase =
  "mt-1.5 w-full rounded-xl border bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0B1D3A] placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-2";

function inputStyle(hasError: boolean) {
  return cn(
    inputBase,
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
      : "border-slate-200 focus:border-[#5B7CF0] focus:ring-[#5B7CF0]/20"
  );
}

export function DnaContactForm({ serviceOptions }: DnaContactFormProps) {
  const [values, setValues] = useState<EnquiryFormValues>({
    serviceInterest: serviceOptions[0]?.title ?? "Medical Claim Investigation",
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    city: "",
    message: "",
    consentGiven: false,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string | undefined>>({});
  const [isPending, setIsPending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<InquiryConfirmation | null>(null);

  function updateField<K extends keyof EnquiryFormValues>(key: K, value: EnquiryFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isPending || confirmation) return;

    const parsed = enquiryFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Record<string, string | undefined> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setServerError("Please correct the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setServerError(null);
    setIsPending(true);

    try {
      const confirmed = await submitPublicInquiry({
        serviceInterest: parsed.data.serviceInterest,
        fullName: parsed.data.fullName,
        organization: parsed.data.organization,
        email: parsed.data.email,
        phone: parsed.data.phone,
        city: parsed.data.city,
        message: parsed.data.message,
        consentGiven: true,
      });
      setConfirmation(confirmed);
    } catch (error) {
      if (error instanceof ApiClientError) {
        if (error.fieldErrors) {
          const next: Record<string, string | undefined> = {};
          for (const [k, msgs] of Object.entries(error.fieldErrors)) {
            if (msgs?.[0]) next[k] = msgs[0];
          }
          setFieldErrors(next);
        }
        setServerError(error.message);
      } else {
        setServerError("An unexpected error occurred while submitting your enquiry. Please try again.");
      }
    } finally {
      setIsPending(false);
    }
  }

  function handleReset() {
    setConfirmation(null);
    setServerError(null);
    setFieldErrors({});
    setValues({
      serviceInterest: serviceOptions[0]?.title ?? "Medical Claim Investigation",
      fullName: "",
      organization: "",
      email: "",
      phone: "",
      city: "",
      message: "",
      consentGiven: false,
    });
  }

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-emerald-200 bg-white p-7 shadow-sm sm:p-9"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1D3A]">Enquiry Confirmed &amp; Logged</h2>
            <p className="text-sm leading-relaxed text-[#1D2F4F]/85">
              Thank you. Your enquiry for{" "}
              <span className="font-semibold text-[#0B1D3A]">{confirmation.serviceInterest}</span>{" "}
              has been received by our intake desk.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-[#0B1D3A]">
              Reference Number: <span className="font-bold">{confirmation.referenceNumber}</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-[#0B1D3A] hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Submit Another Enquiry</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isPending}
      className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_36px_rgba(11,29,58,0.06)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-[#0B1D3A]">Business Enquiry Form</h2>
          <p className="mt-1 text-xs text-[#1D2F4F]/70">
            For authorised insurers, intermediaries, TPAs, corporate risk teams, and institutions.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBDDF5] bg-[#EAF3FD] px-3 py-1 text-xs font-bold text-[#2563EB]">
          <Lock className="h-3.5 w-3.5" />
          <span>Confidential Intake</span>
        </span>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs leading-relaxed text-amber-950">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <span>
          Do not enter sensitive medical records, policy numbers, or private claimant identifiers
          in this form. Detailed files are exchanged only after formal authorisation.
        </span>
      </div>

      <div>
        <label htmlFor="enquiry-service" className="block text-sm font-semibold text-[#0B1D3A]">
          Investigation Service <span className="text-red-600">*</span>
        </label>
        <div className="relative">
          <select
            id="enquiry-service"
            disabled={isPending}
            value={values.serviceInterest}
            onChange={(e) => updateField("serviceInterest", e.target.value)}
            className={cn(inputStyle(Boolean(fieldErrors.serviceInterest)), "appearance-none pr-10 cursor-pointer")}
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
            className="pointer-events-none absolute right-3.5 top-1/2 mt-0.5 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
        </div>
        {fieldErrors.serviceInterest && (
          <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {fieldErrors.serviceInterest}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-full-name" className="block text-sm font-semibold text-[#0B1D3A]">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-full-name"
            type="text"
            disabled={isPending}
            placeholder="Your full name"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            className={inputStyle(Boolean(fieldErrors.fullName))}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-organization" className="block text-sm font-semibold text-[#0B1D3A]">
            Organisation Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-organization"
            type="text"
            disabled={isPending}
            placeholder="Insurer, TPA, or Organisation"
            value={values.organization}
            onChange={(e) => updateField("organization", e.target.value)}
            className={inputStyle(Boolean(fieldErrors.organization))}
          />
          {fieldErrors.organization && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {fieldErrors.organization}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-semibold text-[#0B1D3A]">
            Work Email <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            disabled={isPending}
            placeholder="name@organisation.com"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            className={inputStyle(Boolean(fieldErrors.email))}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-sm font-semibold text-[#0B1D3A]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            disabled={isPending}
            placeholder="+91 98000 00000"
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className={inputStyle(Boolean(fieldErrors.phone))}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {fieldErrors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-city" className="block text-sm font-semibold text-[#0B1D3A]">
          City / Verification Jurisdiction <span className="text-red-600">*</span>
        </label>
        <input
          id="enquiry-city"
          type="text"
          disabled={isPending}
          placeholder="City or district where verification is required"
          value={values.city}
          onChange={(e) => updateField("city", e.target.value)}
          className={inputStyle(Boolean(fieldErrors.city))}
        />
        {fieldErrors.city && (
          <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {fieldErrors.city}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-semibold text-[#0B1D3A]">
          Enquiry Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          disabled={isPending}
          placeholder="Briefly outline the verification scope, claim category, and preferred timeline without sensitive personal or medical records."
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          className={inputStyle(Boolean(fieldErrors.message))}
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-consent" className="flex items-start gap-3 text-xs leading-relaxed text-[#1D2F4F]/85 cursor-pointer">
          <input
            id="enquiry-consent"
            type="checkbox"
            disabled={isPending}
            checked={values.consentGiven}
            onChange={(e) => updateField("consentGiven", e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#0B1D3A]"
          />
          <span>
            I confirm this is a legitimate business enquiry on behalf of an authorised organisation,
            consent to confidential contact regarding this enquiry, and have omitted unnecessary
            sensitive personal or medical records. <span className="text-red-600">*</span>
          </span>
        </label>
        {fieldErrors.consentGiven && (
          <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {fieldErrors.consentGiven}
          </p>
        )}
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
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#0B1D3A] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#1D2F4F] transition-colors disabled:opacity-55 cursor-pointer"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4 text-[#2FE0D0]" />
              <span>Submit Business Enquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
