export const CONTACT_NAME_MAX_LENGTH = 100;
export const CONTACT_EMAIL_MAX_LENGTH = 254;
export const CONTACT_MESSAGE_MAX_LENGTH = 5000;
export const CONTACT_MIN_FILL_TIME_MS = 3000;

export const CONTACT_REASONS = [
  'general',
  'refund',
  'usage',
  'listing',
  'payment',
  'account',
  'bug',
  'feature',
  'other',
] as const;
