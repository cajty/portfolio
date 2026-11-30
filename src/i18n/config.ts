import type { Language } from './translations';

export const DEFAULT_LANGUAGE: Language = 'en';
export const LANGUAGE_COOKIE = 'portfolio-language';
export const LANGUAGE_STORAGE_KEY = 'portfolio-language';

export function parseLanguage(value: unknown): Language | null {
    const candidate = Array.isArray(value) ? value[0] : value;
    return candidate === 'en' || candidate === 'fr' ? candidate : null;
}
