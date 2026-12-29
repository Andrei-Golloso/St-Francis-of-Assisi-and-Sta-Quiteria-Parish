import { z } from 'zod';
import { getManilaTodayISO } from './supabase';

export const INTENTION_TYPES = [
  'Thanksgiving',
  'For the Soul of',
  'Special Intention',
  'Healing & Recovery',
  'Birthday',
  'Wedding Anniversary',
] as const;

const NO_HTML_OR_URL_REGEX = /(<[^>]+>|https?:\/\/|www\.)/i;

export const massIntentionFormSchema = z.object({
  intention_type: z.enum(INTENTION_TYPES, {
    errorMap: () => ({ message: 'Select a valid Mass intention category.' }),
  }),
  intention_names: z
    .string()
    .trim()
    .min(2, 'Enter the name(s) or intention details (at least 2 characters).')
    .max(300, 'Keep intention names within 300 characters.')
    .refine((val) => !NO_HTML_OR_URL_REGEX.test(val), {
      message: 'HTML tags and website links are not allowed.',
    }),
  preferred_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a valid Mass date.')
    .refine((val) => val >= getManilaTodayISO(), {
      message: 'Preferred Mass date cannot be in the past (Manila time).',
    }),
  preferred_mass_time: z
    .string()
    .trim()
    .min(4, 'Select a scheduled Mass time.')
    .max(60, 'Invalid Mass time selection.'),
  requestor_name: z
    .string()
    .trim()
    .min(2, 'Enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.')
    .refine((val) => !NO_HTML_OR_URL_REGEX.test(val), {
      message: 'HTML tags and website links are not allowed.',
    }),
  requestor_contact: z
    .string()
    .trim()
    .min(7, 'Enter a valid mobile number or email address for receipt verification.')
    .max(120, 'Contact information must be 120 characters or fewer.')
    .refine((val) => {
      const normalized = val.trim().replace(/[\s()-]/g, '');
      return /^(?:09\d{9}|\+639\d{9})$/.test(normalized) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
    }, {
      message: 'Enter a valid 11-digit PH mobile number (09XXXXXXXXX / +639XXXXXXXXX) or email address.',
    }),
  stipend_note: z
    .string()
    .trim()
    .max(200, 'Office note must be 200 characters or fewer.')
    .refine((val) => !NO_HTML_OR_URL_REGEX.test(val), {
      message: 'HTML tags and website links are not allowed.',
    })
    .optional()
    .default(''),
  // Honeypot anti-bot field (must stay empty)
  website_url: z.string().max(0, 'Automated submission rejected.').optional().default(''),
});

export type MassIntentionFormValues = z.infer<typeof massIntentionFormSchema>;

export const receiptLookupSchema = z.object({
  reference_code: z
    .string()
    .trim()
    .transform((v) => v.toUpperCase())
    .refine((v) => /^SFASQ-\d{8}-[A-Z0-9]{4}$/.test(v), {
      message: 'Enter a valid reference code (format: SFASQ-YYYYMMDD-XXXX).',
    }),
  requestor_contact: z
    .string()
    .trim()
    .min(7, 'Enter the exact mobile number or email used when submitting.')
    .refine((val) => {
      const normalized = val.trim().replace(/[\s()-]/g, '');
      return /^(?:09\d{9}|\+639\d{9})$/.test(normalized) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
    }, {
      message: 'Enter a valid 11-digit PH mobile number (09XXXXXXXXX / +639XXXXXXXXX) or email address.',
    }),
});
export const PH_MOBILE_REGEX = /^(?:09\d{9}|\+639\d{9})$/;
export const INTENTION_REF_REGEX = /^SFASQ-\d{8}-[A-Z0-9]{4,8}$/i;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeContactInput(value: string): string {
  return value.trim().replace(/[\s()-]/g, '');
}

export function validateContactOrRef(refCode: string, contact: string): string | null {
  const cleanRef = refCode.trim().toUpperCase();
  const cleanContact = normalizeContactInput(contact);
  if (!INTENTION_REF_REGEX.test(cleanRef)) {
    return 'Enter a valid reference code (e.g., SFASQ-20261229-EET6).';
  }
  const validPhone = PH_MOBILE_REGEX.test(cleanContact);
  const validEmail = EMAIL_REGEX.test(cleanContact);
  if (!validPhone && !validEmail) {
    return 'Enter a valid 11-digit PH mobile number (09XXXXXXXXX) or email address.';
  }
  return null;
}
