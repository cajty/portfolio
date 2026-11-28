'use server';

import { headers } from 'next/headers';
import {
    CONTACT_LIMITS,
    hasFieldErrors,
    normalizeContactFields,
    validateContact,
    type ContactActionState,
    type ContactFields,
} from '@/lib/contact';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_TO = 'Belyamaneayoub1@gmail.com';
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_MAP_MAX = 5000;

const submissionWindows = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string): boolean {
    const now = Date.now();

    if (submissionWindows.size > RATE_LIMIT_MAP_MAX) {
        for (const [mapKey, entry] of submissionWindows) {
            if (entry.resetAt <= now) {
                submissionWindows.delete(mapKey);
            }
        }
    }

    const entry = submissionWindows.get(key);
    if (!entry || entry.resetAt <= now) {
        submissionWindows.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
        return false;
    }

    entry.count += 1;
    return entry.count > RATE_LIMIT_MAX;
}

function escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (character) => {
        switch (character) {
            case '&':
                return '&amp;';
            case '<':
                return '&lt;';
            case '>':
                return '&gt;';
            case '"':
                return '&quot;';
            default:
                return '&#39;';
        }
    });
}

async function sendWithResend(
    fields: ContactFields,
    apiKey: string
): Promise<boolean> {
    const to = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO;
    const from = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;
    const safeName = fields.name.replace(/[\r\n]+/g, ' ');
    const subject = `Portfolio message — ${safeName}`;

    const text = [
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        '',
        fields.message,
    ].join('\n');

    const html = `
        <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #0f172a;">
            <p><strong>Name:</strong> ${escapeHtml(fields.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(fields.email)}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <p style="white-space: pre-wrap;">${escapeHtml(fields.message)}</p>
        </div>
    `.trim();

    const response = await fetch(RESEND_ENDPOINT, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            from,
            to: [to],
            reply_to: fields.email,
            subject,
            text,
            html,
        }),
        signal: AbortSignal.timeout(10_000),
    });

    return response.ok;
}

export async function sendContactMessage(
    _previousState: ContactActionState,
    formData: FormData
): Promise<ContactActionState> {
    // Honeypot: real users never see this field. Accept silently so bots
    // do not learn that the submission was rejected.
    if (String(formData.get('company') ?? '').trim().length > 0) {
        return { status: 'success' };
    }

    const rawFields: ContactFields = {
        name: String(formData.get('name') ?? ''),
        email: String(formData.get('email') ?? ''),
        message: String(formData.get('message') ?? ''),
    };

    const fieldErrors = validateContact(rawFields);
    if (hasFieldErrors(fieldErrors)) {
        return { status: 'error', code: 'invalid', fieldErrors };
    }

    const fields = normalizeContactFields(rawFields);

    let clientKey = 'unknown';
    try {
        const requestHeaders = await headers();
        const forwardedFor = requestHeaders.get('x-forwarded-for');
        clientKey =
            forwardedFor?.split(',')[0]?.trim() ||
            requestHeaders.get('x-real-ip')?.trim() ||
            'unknown';
    } catch {
        // Header access can fail outside a request scope; keep the fallback key.
    }

    if (isRateLimited(clientKey)) {
        return { status: 'error', code: 'rate_limited' };
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
        return { status: 'error', code: 'unconfigured' };
    }

    if (fields.message.length > CONTACT_LIMITS.messageMax) {
        return {
            status: 'error',
            code: 'invalid',
            fieldErrors: { message: 'invalid_message' },
        };
    }

    try {
        const sent = await sendWithResend(fields, apiKey);
        if (!sent) {
            return { status: 'error', code: 'send_failed' };
        }
    } catch (error) {
        console.error('Contact form delivery failed', error);
        return { status: 'error', code: 'send_failed' };
    }

    return { status: 'success' };
}
