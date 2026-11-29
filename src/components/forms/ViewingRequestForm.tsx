"use client";

import { useState, useRef } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import {
  validateField,
  validateInquiryForm,
  generateDemoReference,
  type InquiryFormData,
  type ValidationErrors,
} from "@/lib/validation";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface ViewingRequestFormProps {
  propertyTitle: string;
  propertyMode: "buy" | "rent";
}

export function ViewingRequestForm({
  propertyTitle,
  propertyMode,
}: ViewingRequestFormProps) {
  const [form, setForm] = useState<InquiryFormData>({
    fullName: "",
    email: "",
    phone: "",
    viewingType: "in-person",
    preferredDate: "",
    message: "",
  });

  const [errors, setErrors] = useState<ValidationErrors<InquiryFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof InquiryFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextErr = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleBlur = (field: keyof InquiryFormData) => {
    const val = String(form[field] ?? "");
    const nextErr = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: nextErr }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    setErrors({});
    setSubmitting(true);

    // Simulated calm demo submission (clean seam for future POST /api/inquiries)
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(generateDemoReference("HVN"));
    }, 450);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-hairline bg-surface p-6 sm:p-7"
      >
        <div className="flex items-center gap-2.5 text-status-success">
          <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">
            Viewing Request Logged (Demo)
          </span>
        </div>

        <h3 className="mt-4 font-serif text-[26px] font-normal text-ink">
          Thank you, {form.fullName.trim()}.
        </h3>

        <p className="mt-2 text-[14px] leading-relaxed text-ink-secondary">
          Your{" "}
          {form.viewingType === "virtual"
            ? "live virtual walkthrough"
            : "in-person private tour"}{" "}
          request for <strong className="font-medium text-ink">{propertyTitle}</strong>{" "}
          has been recorded under reference{" "}
          <span className="font-medium tabular-nums text-ink">{submittedRef}</span>.
        </p>

        <p className="mt-4 border-t border-hairline pt-4 text-[12px] text-ink-muted">
          Demonstration Notice: No live email or appointment booking was
          dispatched. Haven Properties is a concept showcase.
        </p>

        <div className="mt-5">
          <Button
            variant="editorial"
            onClick={() => {
              setSubmittedRef(null);
              setForm((prev) => ({ ...prev, message: "", preferredDate: "" }));
            }}
            className="w-full"
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  const errorEntries = Object.entries(errors).filter(
    ([, msg]) => Boolean(msg)
  ) as [keyof InquiryFormData, string][];

  return (
    <form
      id="viewing-form"
      onSubmit={handleSubmit}
      noValidate
      className="border border-hairline bg-surface p-6 sm:p-7"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
        {propertyMode === "buy" ? "Private Viewing" : "Executive Tour"}
      </p>
      <h2 className="mt-1.5 font-serif text-[28px] font-normal leading-tight text-ink">
        Arrange a Private Visit
      </h2>
      <p className="mt-2 text-[13px] text-ink-secondary">
        Inquiring about{" "}
        <span className="font-medium text-ink">{propertyTitle}</span>.
      </p>

      {/* Linked Error Summary for multi-error accessibility */}
      {errorEntries.length > 0 ? (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 border border-status-error bg-canvas p-4 text-[13px] text-status-error"
        >
          <p className="font-semibold">
            Please review the following fields:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <a href={`#viewing-${field}`} className="underline">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Tour Format Selector */}
      <div className="mt-5">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary">
          Viewing Format
        </span>
        <div className="mt-2 grid grid-cols-2 border border-hairline bg-canvas p-0.5">
          {(
            [
              { value: "in-person", label: "In-Person" },
              { value: "virtual", label: "Live Virtual" },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                setForm((prev) => ({ ...prev, viewingType: option.value }))
              }
              aria-pressed={form.viewingType === option.value}
              className={`min-h-[40px] text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                form.viewingType === option.value
                  ? "bg-olive text-surface"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <Input
          id="viewing-fullName"
          label="Full Name"
          required
          autoComplete="name"
          placeholder="e.g. Rafael Mendoza"
          value={form.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          onBlur={() => handleBlur("fullName")}
          error={errors.fullName}
        />

        <Input
          id="viewing-email"
          label="Email Address"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          placeholder="name@domain.com"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          onBlur={() => handleBlur("email")}
          error={errors.email}
        />

        <Input
          id="viewing-phone"
          label="Mobile / Telephone"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          placeholder="+63 917 000 0000"
          value={form.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          onBlur={() => handleBlur("phone")}
          error={errors.phone}
        />

        <Input
          id="viewing-preferredDate"
          label="Preferred Date (Optional)"
          type="date"
          value={form.preferredDate}
          onChange={(e) => handleChange("preferredDate", e.target.value)}
        />

        <Textarea
          id="viewing-message"
          label="Notes (Optional)"
          placeholder="Preferred time of day, financing questions, or relocation timeline..."
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          className="min-h-[88px]"
        />
      </div>

      <div className="mt-6">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          aria-busy={submitting}
          className="w-full"
        >
          {submitting ? "Sending Request..." : "Request Private Viewing"}
          {!submitting ? (
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          ) : null}
        </Button>
      </div>

      <p className="mt-3 text-center text-[11px] text-ink-muted">
        Concept showcase form · No payment or live booking required.
      </p>
    </form>
  );
}
