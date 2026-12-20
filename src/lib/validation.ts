export interface InquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  village: string;
  service: string;
  message: string;
  consent: boolean;
  /** Hidden honeypot field — real humans leave this empty */
  website?: string;
}

export type ValidationFieldErrors = Partial<
  Record<'name' | 'phone' | 'email' | 'village' | 'service' | 'message' | 'consent', string>
>;

/** Normalizes an Indian mobile number (strips spaces, dashes, optional +91 / 0 prefix) */
export function normalizeIndianPhone(raw: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const cleaned = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function isValidEmail(raw: string): boolean {
  if (!raw.trim()) return true; // optional field
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

export function validateInquiry(input: InquiryPayload): {
  valid: boolean;
  errors: ValidationFieldErrors;
  sanitized: InquiryPayload;
} {
  const fullName = String(input.fullName || '').trim().slice(0, 120);
  const phone = normalizeIndianPhone(input.phone || '');
  const email = String(input.email || '').trim().slice(0, 160);
  const village = String(input.village || '').trim().slice(0, 120);
  const service = String(input.service || '').trim().slice(0, 160);
  const message = String(input.message || '').trim().slice(0, 2000);
  const consent = Boolean(input.consent);
  const website = String(input.website || '').trim();

  const errors: ValidationFieldErrors = {};

  if (fullName.length < 2) errors.name = 'invalid_name';
  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'invalid_phone';
  if (email && !isValidEmail(email)) errors.email = 'invalid_email';
  if (village.length < 2) errors.village = 'invalid_village';
  if (service.length < 2) errors.service = 'invalid_service';
  if (message.length < 5) errors.message = 'invalid_message';
  if (!consent) errors.consent = 'consent_required';

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      phone,
      email,
      village,
      service,
      message,
      consent,
      website,
    },
  };
}
