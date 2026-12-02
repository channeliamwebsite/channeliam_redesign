export interface ValidationResult {
  valid: boolean;
  error?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateNewsletterEmail(rawEmail: string): ValidationResult {
  const email = rawEmail.trim();
  if (!email) {
    return {
      valid: false,
      error: 'Please enter your email address to subscribe.',
    };
  }
  if (email.length > 254) {
    return {
      valid: false,
      error: 'Email address exceeds maximum supported length.',
    };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return {
      valid: false,
      error: 'Please enter a valid business or personal email address.',
    };
  }
  return { valid: true };
}

export function normalizeSearchQuery(rawQuery: string): string {
  return rawQuery.replace(/\s+/g, ' ').trim();
}
