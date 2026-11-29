"use client";

import { useState, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Property } from "@/types/property";
import { useShortlist } from "@/context/ShortlistContext";
import { formatMonthlyPHP, formatPHP, formatSqm } from "@/lib/format";
import {
  generateDemoReference,
  validateField,
  validateInquiryForm,
  type InquiryFormData,
  type ValidationErrors,
} from "@/lib/validation";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button, ButtonLink } from "@/components/ui/Button";

type InquiryIntent = "viewing" | "rent" | "sell";

interface InquiryFormProps {
  allProperties: Property[];
}

const VALID_INTENTS = new Set<InquiryIntent>(["viewing", "rent", "sell"]);

const STEPS = [
  {
    number: "01",
    title: "Private Briefing",
    detail:
      "Share your desired enclave, architectural preferences, or residence details for confidential review.",
  },
  {
    number: "02",
    title: "Curated Shortlist or Valuation",
    detail:
      "Receive tailored floor-plan dossiers, viewing times, or a discreet representation strategy.",
  },
  {
    number: "03",
    title: "Unhurried Guidance",
    detail:
      "Private in-person or live virtual visits coordinated quietly around your schedule.",
  },
];

export function InquiryForm({ allProperties }: InquiryFormProps) {
  const searchParams = useSearchParams();
  const { savedSlugs } = useShortlist();

  const rawIntent = searchParams.get("intent") as InquiryIntent | null;
  const initialIntent: InquiryIntent =
    rawIntent && VALID_INTENTS.has(rawIntent) ? rawIntent : "viewing";

  const requestedSlug = searchParams.get("property");
  const fromShortlist = searchParams.get("source") === "shortlist";

  const attachedProperties = useMemo(() => {
    if (requestedSlug) {
      const found = allProperties.find((p) => p.slug === requestedSlug);
      return found ? [found] : [];
    }
    if (fromShortlist && savedSlugs.length > 0) {
      const slugSet = new Set(savedSlugs);
      return allProperties.filter((p) => slugSet.has(p.slug));
    }
    return [];
  }, [allProperties, requestedSlug, fromShortlist, savedSlugs]);

  const [intent, setIntent] = useState<InquiryIntent>(initialIntent);
  const [form, setForm] = useState<InquiryFormData>({
    fullName: "",
    email: "",
    phone: "",
    viewingType: "in-person",
    preferredDate: "",
    budgetOrLocation: "",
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
      setSubmittedRef(generateDemoReference("CON"));
    }, 500);
  };

  const errorEntries = Object.entries(errors).filter(
    ([, msg]) => Boolean(msg)
  ) as [keyof InquiryFormData, string][];

  return (
    <div className="grid grid-cols-1 lg:min-h-[calc(100vh-73px)] lg:grid-cols-12">
      {/* =====================================================================
          LEFT 5 COLS: DEEP ESPRESSO CONCIERGE PANEL
         ===================================================================== */}
      <aside
        data-surface="dark"
        className="flex flex-col justify-between bg-dark px-6 py-14 text-ink-dark sm:px-10 lg:col-span-5 lg:px-12 lg:py-20 xl:px-16"
      >
        <div>
          <span className="eyebrow-rule">Private Advisory &amp; Viewings</span>
          <h1 className="mt-6 font-serif text-[38px] font-normal leading-[1.08] text-ink-dark text-editorial-balance sm:text-[46px]">
            Begin a discreet conversation.
          </h1>
          <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.7] text-ink-dark-muted">
            Tell our residential desk what you are looking for—whether
            coordinating private viewings across multiple homes or discussing
            representation for your own property.
          </p>

          {/* Attached Residence(s) Context from Detail Page or Shortlist */}
          {attachedProperties.length > 0 ? (
            <div className="mt-8 border border-hairline-dark bg-dark-elevated p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze-light">
                Attached {attachedProperties.length === 1 ? "Residence" : `Shortlist (${attachedProperties.length})`}
              </p>
              <ul className="mt-4 divide-y divide-hairline-dark">
                {attachedProperties.map((prop) => (
                  <li key={prop.slug} className="flex items-center gap-3.5 py-3 first:pt-0 last:pb-0">
                    <div className="relative h-14 w-16 shrink-0 overflow-hidden bg-dark">
                      <Image
                        src={prop.images[0].src}
                        alt={prop.images[0].alt}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/properties/${prop.slug}`}
                        className="block truncate font-serif text-[18px] text-ink-dark hover:text-bronze-light"
                      >
                        {prop.title}
                      </Link>
                      <p className="text-[12px] tabular-nums text-ink-dark-muted">
                        {prop.mode === "buy"
                          ? formatPHP(prop.pricePhp)
                          : formatMonthlyPHP(prop.pricePhp)}{" "}
                        · {formatSqm(prop.specs.floorAreaSqm)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* 3-Step Expectations */}
          <ol className="mt-10 divide-y divide-hairline-dark border-t border-hairline-dark">
            {STEPS.map((step) => (
              <li key={step.number} className="grid grid-cols-12 gap-3 py-5">
                <span className="col-span-2 text-[11px] font-semibold tracking-[0.16em] text-bronze-light">
                  {step.number}
                </span>
                <div className="col-span-10">
                  <p className="font-serif text-[20px] text-ink-dark">
                    {step.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-dark-muted">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Subtle Architectural Visual Accent */}
        <div className="mt-10 hidden lg:block">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-hairline-dark">
            <Image
              src="/images/properties/twilight-pavilion.jpg"
              alt="Concept architectural twilight residence courtyard"
              fill
              sizes="40vw"
              className="object-cover opacity-85"
            />
          </div>
          <p className="mt-2.5 text-[11px] text-ink-dark-muted">
            Concept Visual · Fictional Haven Properties Advisory Studio
          </p>
        </div>
      </aside>

      {/* =====================================================================
          RIGHT 7 COLS: WARM ALABASTER / PURE LINEN INQUIRY CANVAS
         ===================================================================== */}
      <div className="flex flex-col justify-center bg-canvas px-6 py-14 sm:px-10 lg:col-span-7 lg:px-16 lg:py-20 xl:px-20">
        <div className="mx-auto w-full max-w-[600px]">
          {submittedRef ? (
            <div
              role="status"
              aria-live="polite"
              className="border border-hairline bg-surface p-8 sm:p-10"
            >
              <div className="flex items-center gap-2.5 text-status-success">
                <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Concierge Inquiry Received (Demo)
                </span>
              </div>

              <h2 className="mt-5 font-serif text-[34px] font-normal leading-tight text-ink">
                Thank you, {form.fullName.trim()}.
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                Your{" "}
                {intent === "sell"
                  ? "private property representation inquiry"
                  : intent === "rent"
                  ? "executive leasing consultation"
                  : "private viewing request"}{" "}
                has been logged under demonstration reference{" "}
                <strong className="font-medium tabular-nums text-ink">
                  {submittedRef}
                </strong>
                .
              </p>

              {attachedProperties.length > 0 ? (
                <p className="mt-3 text-[14px] text-ink-secondary">
                  Referenced residences:{" "}
                  <span className="font-medium text-ink">
                    {attachedProperties.map((p) => p.title).join(", ")}
                  </span>
                  .
                </p>
              ) : null}

              <div className="mt-6 border-t border-hairline pt-5 text-[13px] text-ink-muted">
                Demonstration Disclosure: Haven Properties is a concept showcase
                built with structured data. No real email or booking was
                dispatched.
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/properties" variant="primary">
                  Return to Residences
                </ButtonLink>
                <Button
                  variant="editorial"
                  onClick={() => {
                    setSubmittedRef(null);
                    setForm((prev) => ({ ...prev, message: "" }));
                  }}
                >
                  Send Another Inquiry
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-hairline bg-surface p-6 sm:p-10"
            >
              {/* Intent Switcher */}
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  How May We Assist You?
                </span>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(
                    [
                      { value: "viewing", label: "Schedule Viewing" },
                      { value: "rent", label: "Executive Rental" },
                      { value: "sell", label: "List a Property" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setIntent(item.value)}
                      aria-pressed={intent === item.value}
                      className={`min-h-[44px] rounded-[2px] border px-3 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                        intent === item.value
                          ? "border-olive bg-olive text-surface"
                          : "border-hairline bg-canvas text-ink-secondary hover:border-ink hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Linked Error Summary */}
              {errorEntries.length > 0 ? (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="mt-6 border border-status-error bg-canvas p-4 text-[13px] text-status-error"
                >
                  <p className="font-semibold">
                    Please complete the highlighted fields:
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>
                        <a href={`#inquire-${field}`} className="underline">
                          {msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Core Form Fields */}
              <div className="mt-7 space-y-5">
                <Input
                  id="inquire-fullName"
                  label="Full Name"
                  required
                  autoComplete="name"
                  placeholder="e.g. Elena Villanueva"
                  value={form.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  onBlur={() => handleBlur("fullName")}
                  error={errors.fullName}
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    id="inquire-email"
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
                    id="inquire-phone"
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

                {intent === "sell" ? (
                  <Input
                    id="inquire-budgetOrLocation"
                    label="Property Enclave & Approximate Floor / Lot Area"
                    placeholder="e.g. Veranda Grove · 450 sqm floor / 600 sqm lot"
                    value={form.budgetOrLocation}
                    onChange={(e) =>
                      handleChange("budgetOrLocation", e.target.value)
                    }
                  />
                ) : (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Select
                      id="inquire-budgetOrLocation"
                      label={
                        intent === "rent"
                          ? "Target Monthly Budget (PHP)"
                          : "Target Acquisition Budget (PHP)"
                      }
                      value={form.budgetOrLocation}
                      onChange={(e) =>
                        handleChange("budgetOrLocation", e.target.value)
                      }
                    >
                      <option value="">Select a range (optional)</option>
                      {intent === "rent" ? (
                        <>
                          <option value="under-150k">Under ₱150,000 / mo</option>
                          <option value="150k-200k">
                            ₱150,000 – ₱200,000 / mo
                          </option>
                          <option value="over-200k">₱200,000+ / mo</option>
                        </>
                      ) : (
                        <>
                          <option value="under-55m">Under ₱55,000,000</option>
                          <option value="55m-80m">₱55M – ₱80M</option>
                          <option value="over-80m">₱80M and Above</option>
                        </>
                      )}
                    </Select>

                    <Input
                      id="inquire-preferredDate"
                      label="Preferred Viewing Date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) =>
                        handleChange("preferredDate", e.target.value)
                      }
                    />
                  </div>
                )}

                <Textarea
                  id="inquire-message"
                  label={
                    intent === "sell"
                      ? "About Your Residence"
                      : "Your Requirements & Preferences"
                  }
                  required
                  placeholder={
                    intent === "sell"
                      ? "Share architectural highlights, desired timeline, and any discretion requirements..."
                      : "Let us know your preferred enclaves, ideal move-in timeline, or questions about the attached residence(s)..."
                  }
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
                  className="w-full"
                >
                  {submitting
                    ? "Submitting Request..."
                    : intent === "sell"
                    ? "Request Private Valuation"
                    : "Submit Private Inquiry"}
                  {!submitting ? (
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  ) : null}
                </Button>
              </div>

              <p className="mt-4 text-center text-[12px] text-ink-muted">
                Haven Properties Concept Showcase · Client-side validated demo
                experience (no payments or live reservations).
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
