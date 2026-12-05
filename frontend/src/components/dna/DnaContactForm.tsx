"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { ApiClientError, submitPublicInquiry } from "@/lib/api";
import { cn } from "@/lib/cn";
import { enquiryFormSchema, type EnquiryFormValues } from "@/lib/validation/enquirySchema";
import { COUNTRIES, DEFAULT_COUNTRY, type Country } from "@/data/dna/countryCodes";
import type { InquiryConfirmation } from "@/types/agency";

interface DnaContactFormProps {
  serviceOptions: Array<{ slug: string; title: string }>;
}

const pillInputBase =
  "w-full bg-white border hover:border-slate-300 focus:outline-none focus:ring-2 rounded-full px-5 py-3.5 text-[#0B1D3A] font-medium placeholder:text-slate-400 placeholder:font-normal transition-all duration-200 text-sm";

function pillInputStyle(hasError: boolean) {
  return cn(
    pillInputBase,
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
      : "border-slate-200 focus:border-[#5B7CF0] focus:ring-[#5B7CF0]/25"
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

  const [selectedCountry, setSelectedCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string | undefined>>({});
  const [isPending, setIsPending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<InquiryConfirmation | null>(null);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COUNTRIES;
    const cleanQ = q.replace(/^\+/, "");
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.includes(q) ||
        c.code.replace(/^\+/, "").includes(cleanQ) ||
        c.iso.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  useEffect(() => {
    if (!isDropdownOpen) return;
    const timer = setTimeout(() => searchInputRef.current?.focus(), 40);
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDropdownOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [isDropdownOpen]);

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

    const localPhone = values.phone.trim();
    const formattedPhone = localPhone ? `${selectedCountry.code} ${localPhone}` : "";
    const candidate: EnquiryFormValues = {
      ...values,
      phone: formattedPhone,
    };

    const parsed = enquiryFormSchema.safeParse(candidate);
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
    setSelectedCountry(DEFAULT_COUNTRY);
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

  return (
    <div className="bg-slate-50/90 border border-slate-300/75 shadow-[0_8px_30px_rgba(11,29,58,0.06)] rounded-3xl p-6 sm:p-10">
      <div className="rounded-2xl">
        <h2 className="font-editorial-serif font-serif text-3xl sm:text-[2.25rem] font-extrabold tracking-tight text-[#0B1D3A] mb-8">
          Send Us Message
        </h2>

        {confirmation ? (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center py-14 text-center"
          >
            <div className="w-16 h-16 bg-[#5B7CF0]/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 size={36} className="text-[#5B7CF0]" />
            </div>
            <h3 className="text-3xl font-bold text-[#0B1D3A] mb-3">Enquiry Logged!</h3>
            <p className="text-[#1D2F4F]/75 mb-4 text-base max-w-md">
              Thank you. Your confidential enquiry for{" "}
              <span className="font-semibold text-[#0B1D3A]">{confirmation.serviceInterest}</span>{" "}
              has been received by our intake coordination desk.
            </p>
            <div className="mb-8 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-mono text-xs text-[#0B1D3A] shadow-2xs">
              Reference Number: <span className="font-bold">{confirmation.referenceNumber}</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 bg-[#0B1D3A] hover:bg-[#1D2F4F] text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all shadow-sm cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 text-[#2FE0D0]" />
              <span>Send another message</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate aria-busy={isPending} className="space-y-6">
            {serverError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            {/* Row 1: Full Name | Work Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="enquiry-full-name"
                  className="block text-xs uppercase tracking-wider text-[#0B1D3A]/85 mb-2 font-bold"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="enquiry-full-name"
                  type="text"
                  disabled={isPending}
                  placeholder="John Doe"
                  value={values.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className={pillInputStyle(Boolean(fieldErrors.fullName))}
                />
                {fieldErrors.fullName && (
                  <p className="mt-1.5 pl-4 text-xs font-medium text-red-600" role="alert">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-xs uppercase tracking-wider text-[#0B1D3A]/85 mb-2 font-bold"
                >
                  Work Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  disabled={isPending}
                  placeholder="name@organisation.com"
                  value={values.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className={pillInputStyle(Boolean(fieldErrors.email))}
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 pl-4 text-xs font-medium text-red-600" role="alert">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Phone Number (with Country Dial Picker) | Organisation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-xs uppercase tracking-wider text-[#0B1D3A]/85 mb-2 font-bold"
                >
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div
                  className={cn(
                    "flex bg-white rounded-full border hover:border-slate-300 focus-within:ring-2 transition-all duration-200 relative",
                    fieldErrors.phone
                      ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-200"
                      : "border-slate-200 focus-within:border-[#5B7CF0] focus-within:ring-[#5B7CF0]/25"
                  )}
                >
                  <div ref={dropdownRef} className="relative flex items-center shrink-0">
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => {
                        setSearchQuery("");
                        setIsDropdownOpen((prev) => !prev);
                      }}
                      className="flex items-center gap-1.5 pl-4 pr-2.5 py-3.5 bg-transparent cursor-pointer rounded-l-full hover:bg-slate-50/80 transition-colors focus:outline-none"
                      aria-haspopup="listbox"
                      aria-expanded={isDropdownOpen}
                      title={`${selectedCountry.name} (${selectedCountry.code})`}
                    >
                      <span className="text-sm leading-none" aria-hidden="true">
                        {selectedCountry.flagEmoji}
                      </span>
                      <span className="text-xs font-semibold text-[#0B1D3A]">
                        {selectedCountry.code}
                      </span>
                      <ChevronDown
                        size={12}
                        className={cn(
                          "text-slate-400 transition-transform duration-200 shrink-0",
                          isDropdownOpen && "rotate-180 text-[#5B7CF0]"
                        )}
                      />
                    </button>

                    {isDropdownOpen && (
                      <div
                        className="absolute top-full left-0 mt-2 w-[280px] sm:w-[320px] max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl shadow-[0_12px_40px_rgba(11,29,58,0.18)] border border-slate-200/90 z-50 overflow-hidden"
                        role="listbox"
                      >
                        <div className="p-2.5 border-b border-slate-100 bg-slate-50/80 sticky top-0 z-10 flex items-center gap-2">
                          <Search size={14} className="text-slate-400 shrink-0 ml-1" />
                          <input
                            ref={searchInputRef}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search country or code..."
                            className="w-full bg-white border border-slate-200 rounded-full px-3 py-1.5 text-xs text-[#0B1D3A] placeholder:text-slate-400 outline-none focus:border-[#5B7CF0]"
                          />
                          {searchQuery && (
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery("");
                                searchInputRef.current?.focus();
                              }}
                              className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
                            >
                              <X size={12} />
                            </button>
                          )}
                        </div>

                        <div className="max-h-60 overflow-y-auto overscroll-contain divide-y divide-slate-50">
                          {filteredCountries.length > 0 ? (
                            filteredCountries.map((c) => {
                              const isSelected = c.iso === selectedCountry.iso;
                              return (
                                <button
                                  key={`${c.iso}-${c.code}`}
                                  type="button"
                                  onClick={() => {
                                    setSelectedCountry(c);
                                    setIsDropdownOpen(false);
                                  }}
                                  className={cn(
                                    "w-full flex items-center justify-between px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer",
                                    isSelected
                                      ? "bg-[#5B7CF0]/10 text-[#2563EB] font-semibold"
                                      : "hover:bg-slate-50 text-[#1D2F4F]/85"
                                  )}
                                  role="option"
                                  aria-selected={isSelected}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                                    <span className="text-sm leading-none shrink-0" aria-hidden="true">
                                      {c.flagEmoji}
                                    </span>
                                    <span className="truncate">{c.name}</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                    <span className="font-semibold text-slate-500">{c.code}</span>
                                    {isSelected && <Check size={13} className="text-[#2563EB]" />}
                                  </div>
                                </button>
                              );
                            })
                          ) : (
                            <div className="p-4 text-center text-xs text-slate-400">
                              No country or calling code found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <input
                    id="enquiry-phone"
                    type="tel"
                    disabled={isPending}
                    placeholder="Enter phone number"
                    value={values.phone}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/[^0-9\s()-]/g, "");
                      updateField("phone", clean);
                    }}
                    className="w-full bg-transparent border-none px-3 py-3.5 text-[#0B1D3A] placeholder:text-slate-400 outline-none text-sm rounded-r-full"
                  />
                </div>
                {fieldErrors.phone && (
                  <p className="mt-1.5 pl-4 text-xs font-medium text-red-600" role="alert">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-organization"
                  className="block text-xs uppercase tracking-wider text-[#0B1D3A]/85 mb-2 font-bold"
                >
                  Organisation Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="enquiry-organization"
                  type="text"
                  disabled={isPending}
                  placeholder="Insurer, TPA, or Organisation"
                  value={values.organization}
                  onChange={(e) => updateField("organization", e.target.value)}
                  className={pillInputStyle(Boolean(fieldErrors.organization))}
                />
                {fieldErrors.organization && (
                  <p className="mt-1.5 pl-4 text-xs font-medium text-red-600" role="alert">
                    {fieldErrors.organization}
                  </p>
                )}
              </div>
            </div>

            {/* Row 3: Investigation Service | City / Jurisdiction */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-xs uppercase tracking-wider text-[#0B1D3A]/85 mb-2 font-bold"
                >
                  Investigation Service <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    id="enquiry-service"
                    disabled={isPending}
                    value={values.serviceInterest}
                    onChange={(e) => updateField("serviceInterest", e.target.value)}
                    className={cn(
                      pillInputStyle(Boolean(fieldErrors.serviceInterest)),
                      "appearance-none pr-10 cursor-pointer"
                    )}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option.slug} value={option.title}>
                        {option.title}
                      </option>
                    ))}
                    <option value="General / Multi-Service Enquiry">
                      General / Multi-Service Enquiry
                    </option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                </div>
                {fieldErrors.serviceInterest && (
                  <p className="mt-1.5 pl-4 text-xs font-medium text-red-600" role="alert">
                    {fieldErrors.serviceInterest}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-city"
                  className="block text-xs uppercase tracking-wider text-[#0B1D3A]/85 mb-2 font-bold"
                >
                  City / Jurisdiction <span className="text-red-500">*</span>
                </label>
                <input
                  id="enquiry-city"
                  type="text"
                  disabled={isPending}
                  placeholder="Enter target city or state"
                  value={values.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className={pillInputStyle(Boolean(fieldErrors.city))}
                />
                {fieldErrors.city && (
                  <p className="mt-1.5 pl-4 text-xs font-medium text-red-600" role="alert">
                    {fieldErrors.city}
                  </p>
                )}
              </div>
            </div>

            {/* Row 4: Message */}
            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-xs uppercase tracking-wider text-[#0B1D3A]/85 mb-2 font-bold"
              >
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="enquiry-message"
                rows={4}
                disabled={isPending}
                placeholder="Enter your verification scope and enquiry message (without sensitive medical records or private claimant IDs)..."
                value={values.message}
                onChange={(e) => updateField("message", e.target.value)}
                className={cn(
                  "w-full bg-white border hover:border-slate-300 focus:outline-none focus:ring-2 rounded-2xl px-5 py-3.5 text-[#0B1D3A] placeholder:text-slate-400 transition-all duration-200 resize-none text-sm",
                  fieldErrors.message
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-slate-200 focus:border-[#5B7CF0] focus:ring-[#5B7CF0]/25"
                )}
              />
              {fieldErrors.message && (
                <p className="mt-1.5 pl-4 text-xs font-medium text-red-600" role="alert">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {/* Row 5: Authorised Consent */}
            <div>
              <label
                htmlFor="enquiry-consent"
                className="flex items-start gap-3 text-xs leading-relaxed text-[#1D2F4F]/85 cursor-pointer"
              >
                <input
                  id="enquiry-consent"
                  type="checkbox"
                  disabled={isPending}
                  checked={values.consentGiven}
                  onChange={(e) => updateField("consentGiven", e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#0B1D3A]"
                />
                <span>
                  I confirm this is an authorised business enquiry and have omitted sensitive medical
                  files or personal claimant identifiers. <span className="text-red-500">*</span>
                </span>
              </label>
              {fieldErrors.consentGiven && (
                <p className="mt-1.5 pl-7 text-xs font-medium text-red-600" role="alert">
                  {fieldErrors.consentGiven}
                </p>
              )}
            </div>

            {/* Row 6: Full-Width Navy Pill Button Matching Reference */}
            <button
              type="submit"
              disabled={isPending}
              className="group w-full flex items-center justify-center gap-2.5 bg-[#0B1D3A] hover:bg-[#1D2F4F] text-white px-6 py-4 rounded-full text-sm sm:text-[15px] font-bold tracking-wide transition-all shadow-md hover:shadow-lg disabled:opacity-55 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#2FE0D0]" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-0 group-hover:opacity-0 group-hover:w-0" />
                  <span>Send Message</span>
                  <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </>
              )}
            </button>

            {/* Bottom Privacy Note Matching Reference */}
            <div className="flex gap-2 items-start pt-1">
              <div className="text-slate-400 mt-[3px] shrink-0 border border-slate-300 rounded-full w-3.5 h-3.5 flex items-center justify-center text-[9px] font-bold">
                i
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                By submitting this message, you agree to our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#0B1D3A] hover:text-[#5B7CF0] underline transition-colors"
                >
                  Privacy Policy
                </Link>
                . Please do not upload medical records or private claimant IDs here; confidential
                files are handled offline only after written client authorisation.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
