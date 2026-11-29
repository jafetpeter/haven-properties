"use client";

import { useState, useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  generateDemoReference,
  validateField,
  validateInquiryForm,
  type InquiryFormData,
  type ValidationErrors,
} from "@/lib/validation";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [form, setForm] = useState<InquiryFormData>({
    fullName: "",
    email: "",
    phone: "",
    topic: "general",
    message: "",
  });

  const [errors, setErrors] = useState<ValidationErrors<InquiryFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof InquiryFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextErr = validateField(field, value, field === "message");
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleBlur = (field: keyof InquiryFormData) => {
    const nextErr = validateField(
      field,
      String(form[field] ?? ""),
      field === "message"
    );
    setErrors((prev) => ({ ...prev, [field]: nextErr }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(form, {
      requireMessage: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    setErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(generateDemoReference("MSG"));
    }, 450);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-hairline bg-surface p-8 sm:p-10"
      >
        <div className="flex items-center gap-2.5 text-status-success">
          <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">
            Message Logged (Demo)
          </span>
        </div>

        <h2 className="mt-5 font-serif text-[32px] font-normal text-ink">
          Thank you for reaching out, {form.fullName.trim()}.
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
          Your note has been captured under demonstration reference{" "}
          <strong className="font-medium tabular-nums text-ink">
            {submittedRef}
          </strong>
          . In a production deployment, this routes directly to the Haven studio
          concierge inbox.
        </p>
        <p className="mt-5 border-t border-hairline pt-4 text-[12px] text-ink-muted">
          Concept Showcase Disclosure: No live email was transmitted.
        </p>
        <div className="mt-6">
          <Button
            variant="editorial"
            onClick={() => {
              setSubmittedRef(null);
              setForm({
                fullName: "",
                email: "",
                phone: "",
                topic: "general",
                message: "",
              });
            }}
          >
            Send Another Message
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
      onSubmit={handleSubmit}
      noValidate
      className="border border-hairline bg-surface p-6 sm:p-10"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
        Direct Studio Message
      </p>
      <h2 className="mt-2 font-serif text-[30px] font-normal text-ink">
        Write to Our Desk
      </h2>

      {errorEntries.length > 0 ? (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 border border-status-error bg-canvas p-4 text-[13px] text-status-error"
        >
          <p className="font-semibold">
            Please review the following fields before sending:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <a href={`#contact-${field}`} className="underline">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6 space-y-5">
        <Input
          id="contact-fullName"
          label="Full Name"
          required
          autoComplete="name"
          placeholder="e.g. Marco Alcaraz"
          value={form.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          onBlur={() => handleBlur("fullName")}
          error={errors.fullName}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input
            id="contact-email"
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
            id="contact-phone"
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
        </div>

        <Select
          id="contact-topic"
          label="Inquiry Topic"
          value={form.topic}
          onChange={(e) => handleChange("topic", e.target.value)}
        >
          <option value="general">General Studio Inquiry</option>
          <option value="acquisitions">Buying a Residence</option>
          <option value="leasing">Executive Rental / Relocation</option>
          <option value="representation">List a Property With Haven</option>
          <option value="press">Architectural Press &amp; Collaborations</option>
        </Select>

        <Textarea
          id="contact-message"
          label="Message"
          required
          placeholder="How can our studio help you today?"
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          error={errors.message}
        />
      </div>

      <div className="mt-7">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          aria-busy={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? "Sending Message..." : "Send Message"}
          {!submitting ? (
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          ) : null}
        </Button>
      </div>
    </form>
  );
}
