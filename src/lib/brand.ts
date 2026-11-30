export const SITE_URL = 'https://belyamaneayoub.vercel.app';
export const SITE_NAME = 'Ayoub Belyamane';

/**
 * Canonical brand colors. Keep in sync with tailwind.config.js — these are
 * only for contexts where Tailwind classes cannot be used (metadata, email
 * HTML, third-party data fallbacks).
 */
export const BRAND_COLORS = {
  primary600: '#2563EB',
  primary700: '#1D4ED8',
  accent300: '#67E8F9',
  neutral200: '#E2E8F0',
  neutral400: '#94A3B8',
  neutral500: '#64748B',
  neutral900: '#0F172A',
} as const;
