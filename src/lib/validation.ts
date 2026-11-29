export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  intent?: string;
  viewingType?: "in-person" | "virtual";
  preferredDate?: string;
  budgetOrLocation?: string;
  topic?: string;
  message: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_REGEX = /\d/g;

export function validateField(
  name: keyof InquiryFormData,
  value: string,
  requiredMessage?: boolean
): string | undefined {
  const trimmed = value.trim();

  if (name === "fullName") {
    if (!trimmed) return "Please enter your full name.";
    if (trimmed.length < 2) return "Please enter at least 2 characters.";
  }

  if (name === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_REGEX.test(trimmed)) {
      return "Please enter a valid email address (e.g. name@domain.com).";
    }
  }

  if (name === "phone") {
    if (!trimmed) return "Please enter a contact number.";
    const digits = trimmed.match(PHONE_DIGITS_REGEX)?.length ?? 0;
    if (digits < 7 || digits > 15) {
      return "Please enter a valid Philippine or international phone number.";
    }
  }

  if (name === "message" && requiredMessage) {
    if (!trimmed) return "Please share a brief note about your inquiry.";
    if (trimmed.length < 10) {
      return "Please provide a few more details (at least 10 characters).";
    }
  }

  return undefined;
}

export function validateInquiryForm(
  data: InquiryFormData,
  options: { requireMessage?: boolean } = {}
): ValidationErrors<InquiryFormData> {
  const errors: ValidationErrors<InquiryFormData> = {};

  const fullNameError = validateField("fullName", data.fullName);
  if (fullNameError) errors.fullName = fullNameError;

  const emailError = validateField("email", data.email);
  if (emailError) errors.email = emailError;

  const phoneError = validateField("phone", data.phone);
  if (phoneError) errors.phone = phoneError;

  if (options.requireMessage) {
    const messageError = validateField("message", data.message, true);
    if (messageError) errors.message = messageError;
  }

  return errors;
}

export function generateDemoReference(prefix = "HVN"): string {
  const stamp = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${stamp}`;
}
