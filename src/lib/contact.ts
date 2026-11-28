export const CONTACT_LIMITS = {
    nameMin: 2,
    nameMax: 100,
    emailMax: 254,
    messageMin: 10,
    messageMax: 5000,
} as const;

export type ContactField = 'name' | 'email' | 'message';
export type ContactFields = Record<ContactField, string>;
export type ContactFieldErrors = Partial<Record<ContactField, string>>;
export type ContactErrorCode =
    | 'invalid'
    | 'rate_limited'
    | 'unconfigured'
    | 'send_failed';

export interface ContactActionState {
    status: 'idle' | 'success' | 'error';
    code?: ContactErrorCode;
    fieldErrors?: ContactFieldErrors;
}

export const initialContactState: ContactActionState = { status: 'idle' };

export const CONTACT_FIELDS: ContactField[] = ['name', 'email', 'message'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(fields: ContactFields): ContactFieldErrors {
    const errors: ContactFieldErrors = {};

    const name = fields.name.trim();
    const email = fields.email.trim();
    const message = fields.message.trim();

    if (name.length < CONTACT_LIMITS.nameMin || name.length > CONTACT_LIMITS.nameMax) {
        errors.name = 'invalid_name';
    }

    if (email.length === 0 || email.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
        errors.email = 'invalid_email';
    }

    if (
        message.length < CONTACT_LIMITS.messageMin ||
        message.length > CONTACT_LIMITS.messageMax
    ) {
        errors.message = 'invalid_message';
    }

    return errors;
}

export function hasFieldErrors(errors: ContactFieldErrors): boolean {
    return Object.values(errors).some(Boolean);
}

export function normalizeContactFields(fields: ContactFields): ContactFields {
    return {
        name: fields.name.trim().replace(/\s+/g, ' '),
        email: fields.email.trim(),
        message: fields.message.trim(),
    };
}
