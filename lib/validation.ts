/**
 * Shared validation for the consultation form.
 * Used on the client (instant feedback) and in the API route (never trust the client).
 */
export type ConsultationData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** Optional free-text message about the project */
  message: string;
  smsConsent: boolean;
};

export type FieldErrors = Partial<Record<keyof ConsultationData, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_RE = /^[\p{L}][\p{L}\s'.-]*$/u;
export const MESSAGE_MAX = 2000;

export function validateConsultation(data: ConsultationData): FieldErrors {
  const errors: FieldErrors = {};
  const first = data.firstName.trim();
  const last = data.lastName.trim();
  const phoneDigits = data.phone.replace(/\D/g, "");

  if (!first) errors.firstName = "Please enter your first name.";
  else if (first.length > 50 || !NAME_RE.test(first)) errors.firstName = "Please enter a valid first name.";

  if (!last) errors.lastName = "Please enter your last name.";
  else if (last.length > 50 || !NAME_RE.test(last)) errors.lastName = "Please enter a valid last name.";

  if (!data.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(data.email.trim()) || data.email.length > 254)
    errors.email = "That email address doesn't look right.";

  if (!phoneDigits) errors.phone = "Please enter your phone number.";
  else if (phoneDigits.length < 7 || phoneDigits.length > 15) errors.phone = "Please enter a valid phone number.";

  if (data.message.length > MESSAGE_MAX) errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;

  return errors;
}
