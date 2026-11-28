'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import {
    AlertCircle,
    CheckCircle2,
    Clock,
    Loader2,
    Lock,
    Send,
} from 'lucide-react';
import { sendContactMessage } from '@/lib/actions/contact';
import {
    CONTACT_FIELDS,
    CONTACT_LIMITS,
    hasFieldErrors,
    initialContactState,
    validateContact,
    type ContactField,
    type ContactFieldErrors,
    type ContactFields,
} from '@/lib/contact';
import { useLanguage } from '../../i18n/LanguageContext';
import type { Copy } from '../../i18n/translations';

type ContactErrorKey = keyof Copy['contact']['form']['errors'];

const EMPTY_FIELDS: ContactFields = { name: '', email: '', message: '' };
const EMPTY_TOUCHED: Record<ContactField, boolean> = {
    name: false,
    email: false,
    message: false,
};

const FIELD_ERROR_KEYS: Record<ContactField, ContactErrorKey> = {
    name: 'invalid_name',
    email: 'invalid_email',
    message: 'invalid_message',
};

const INPUT_BASE =
    'mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-neutral-900 shadow-sm transition-colors placeholder:text-neutral-400 focus:outline-none dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500';
const INPUT_NORMAL =
    'border-neutral-300 hover:border-neutral-400 focus:border-blue-500 dark:border-neutral-700 dark:hover:border-neutral-600 dark:focus:border-blue-400';
const INPUT_INVALID =
    'border-red-500 hover:border-red-500 focus:border-red-500 dark:border-red-400 dark:hover:border-red-400 dark:focus:border-red-400';

interface ContactFormProps {
    email: string;
}

export function ContactForm({ email }: ContactFormProps) {
    const { copy } = useLanguage();
    const formCopy = copy.contact.form;

    const [values, setValues] = useState<ContactFields>(EMPTY_FIELDS);
    const [touched, setTouched] = useState(EMPTY_TOUCHED);
    const [clientErrors, setClientErrors] = useState<ContactFieldErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [lastSubmittedValues, setLastSubmittedValues] = useState<ContactFields | null>(null);
    const [dismissedSuccess, setDismissedSuccess] = useState(false);

    const [state, formAction, pending] = useActionState(
        sendContactMessage,
        initialContactState
    );

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);
    const summaryRef = useRef<HTMLDivElement>(null);
    const successRef = useRef<HTMLDivElement>(null);

    const refs = { name: nameRef, email: emailRef, message: messageRef };

    const localizeFieldError = (field: ContactField, code?: string): string | undefined => {
        if (!code) return undefined;
        const key: ContactErrorKey =
            code in formCopy.errors ? (code as ContactErrorKey) : FIELD_ERROR_KEYS[field];
        return formCopy.errors[key];
    };

    const serverErrors: ContactFieldErrors = {};
    if (state.status === 'error' && state.fieldErrors) {
        for (const field of CONTACT_FIELDS) {
            const message = localizeFieldError(field, state.fieldErrors[field]);
            if (message) serverErrors[field] = message;
        }
    }

    const getFieldError = (field: ContactField): string | undefined => {
        if ((touched[field] || submitted) && clientErrors[field]) {
            return clientErrors[field];
        }
        const submittedValueUnchanged =
            lastSubmittedValues !== null && lastSubmittedValues[field] === values[field];
        if (state.status === 'error' && submittedValueUnchanged) {
            return serverErrors[field];
        }
        return undefined;
    };

    useEffect(() => {
        if (state.status === 'success') {
            successRef.current?.focus();
            return;
        }
        if (state.status !== 'error') return;

        if (state.code === 'invalid' && state.fieldErrors) {
            const firstInvalid = CONTACT_FIELDS.find((field) => state.fieldErrors?.[field]);
            if (firstInvalid) {
                refs[firstInvalid].current?.focus();
                return;
            }
        }
        summaryRef.current?.focus();
        // refs is stable; only react to action state changes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state]);

    const updateField = (field: ContactField, value: string) => {
        const nextValues = { ...values, [field]: value };
        setValues(nextValues);

        if (clientErrors[field]) {
            const nextErrors = validateContact(nextValues);
            setClientErrors((previous) => ({
                ...previous,
                [field]: localizeFieldError(field, nextErrors[field]),
            }));
        }
    };

    const handleBlur = (field: ContactField) => {
        setTouched((previous) => ({ ...previous, [field]: true }));
        const nextErrors = validateContact(values);
        setClientErrors((previous) => ({
            ...previous,
            [field]: localizeFieldError(field, nextErrors[field]),
        }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        const errors = validateContact(values);
        setSubmitted(true);
        setDismissedSuccess(false);
        setLastSubmittedValues(values);

        if (hasFieldErrors(errors)) {
            event.preventDefault();
            const localized: ContactFieldErrors = {};
            for (const field of CONTACT_FIELDS) {
                localized[field] = localizeFieldError(field, errors[field]);
            }
            setClientErrors(localized);
            const firstInvalid = CONTACT_FIELDS.find((field) => localized[field]);
            if (firstInvalid) refs[firstInvalid].current?.focus();
            return;
        }

        setClientErrors({});
    };

    const handleMessageKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
        }
    };

    const handleSendAnother = () => {
        setDismissedSuccess(true);
        setValues(EMPTY_FIELDS);
        setTouched(EMPTY_TOUCHED);
        setClientErrors({});
        setSubmitted(false);
        setLastSubmittedValues(null);
        window.setTimeout(() => nameRef.current?.focus(), 0);
    };

    const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
        `Portfolio contact — ${values.name.trim() || 'New message'}`
    )}&body=${encodeURIComponent(
        `${values.message}\n\n— ${values.name}\n${values.email}`.trim()
    )}`;

    const showSuccess = state.status === 'success' && !dismissedSuccess;
    const showMailFallback =
        state.status === 'error' &&
        (state.code === 'unconfigured' || state.code === 'send_failed');

    if (showSuccess) {
        return (
            <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="flex h-full flex-col justify-center rounded-2xl bg-white p-6 text-neutral-900 shadow-xl ring-1 ring-black/5 focus:outline-none dark:bg-neutral-900 dark:text-neutral-100 sm:p-8"
            >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <CheckCircle2 size={26} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold sm:text-2xl">{formCopy.successTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {formCopy.successDescription}
                </p>
                <button
                    type="button"
                    onClick={handleSendAnother}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800"
                >
                    {formCopy.sendAnother}
                </button>
            </div>
        );
    }

    return (
        <form
            action={formAction}
            onSubmit={handleSubmit}
            noValidate
            aria-busy={pending}
            className="relative rounded-2xl bg-white p-5 text-neutral-900 shadow-xl ring-1 ring-black/5 dark:bg-neutral-900 dark:text-neutral-100 sm:p-6"
        >
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-xl font-bold sm:text-2xl">{formCopy.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {formCopy.subtitle}
                    </p>
                </div>
                <span
                    className="hidden shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 sm:inline-flex"
                    aria-hidden="true"
                >
                    <Clock size={13} />
                    24h
                </span>
            </div>

            {state.status === 'error' && (
                <div
                    ref={summaryRef}
                    tabIndex={-1}
                    role="alert"
                    className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 focus:outline-none dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200"
                >
                    <div className="flex items-start gap-2">
                        <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                            <p className="font-medium">
                                {formCopy.errors[state.code ?? 'send_failed']}
                            </p>
                            {showMailFallback && (
                                <a
                                    href={mailtoHref}
                                    className="mt-1 inline-block font-semibold underline underline-offset-2 hover:no-underline"
                                >
                                    {formCopy.openMailApp}
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <div className="mt-5 space-y-4">
                <div>
                    <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-neutral-800 dark:text-neutral-200"
                    >
                        {formCopy.name}
                        <span aria-hidden="true" className="ml-0.5 text-red-600 dark:text-red-400">
                            *
                        </span>
                        <span className="sr-only"> ({formCopy.required})</span>
                    </label>
                    <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={CONTACT_LIMITS.nameMax}
                        placeholder={formCopy.namePlaceholder}
                        value={values.name}
                        onChange={(event) => updateField('name', event.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={getFieldError('name') ? true : undefined}
                        aria-describedby={getFieldError('name') ? 'contact-name-error' : undefined}
                        className={`${INPUT_BASE} ${getFieldError('name') ? INPUT_INVALID : INPUT_NORMAL}`}
                    />
                    {getFieldError('name') && (
                        <p
                            id="contact-name-error"
                            className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400"
                        >
                            <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                            {getFieldError('name')}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-neutral-800 dark:text-neutral-200"
                    >
                        {formCopy.email}
                        <span aria-hidden="true" className="ml-0.5 text-red-600 dark:text-red-400">
                            *
                        </span>
                        <span className="sr-only"> ({formCopy.required})</span>
                    </label>
                    <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        maxLength={CONTACT_LIMITS.emailMax}
                        placeholder={formCopy.emailPlaceholder}
                        value={values.email}
                        onChange={(event) => updateField('email', event.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={getFieldError('email') ? true : undefined}
                        aria-describedby={getFieldError('email') ? 'contact-email-error' : undefined}
                        className={`${INPUT_BASE} ${getFieldError('email') ? INPUT_INVALID : INPUT_NORMAL}`}
                    />
                    {getFieldError('email') && (
                        <p
                            id="contact-email-error"
                            className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400"
                        >
                            <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                            {getFieldError('email')}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-neutral-800 dark:text-neutral-200"
                    >
                        {formCopy.message}
                        <span aria-hidden="true" className="ml-0.5 text-red-600 dark:text-red-400">
                            *
                        </span>
                        <span className="sr-only"> ({formCopy.required})</span>
                    </label>
                    <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        maxLength={CONTACT_LIMITS.messageMax}
                        placeholder={formCopy.messagePlaceholder}
                        value={values.message}
                        onChange={(event) => updateField('message', event.target.value)}
                        onBlur={() => handleBlur('message')}
                        onKeyDown={handleMessageKeyDown}
                        aria-invalid={getFieldError('message') ? true : undefined}
                        aria-describedby={
                            getFieldError('message')
                                ? 'contact-message-error'
                                : 'contact-message-hint'
                        }
                        className={`${INPUT_BASE} resize-y ${getFieldError('message') ? INPUT_INVALID : INPUT_NORMAL}`}
                    />
                    {getFieldError('message') ? (
                        <p
                            id="contact-message-error"
                            className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400"
                        >
                            <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                            {getFieldError('message')}
                        </p>
                    ) : (
                        <p
                            id="contact-message-hint"
                            className="mt-1.5 text-right text-xs text-neutral-500 dark:text-neutral-400"
                        >
                            {values.message.length > CONTACT_LIMITS.messageMax * 0.9
                                ? `${values.message.length.toLocaleString()} / ${CONTACT_LIMITS.messageMax.toLocaleString()}`
                                : formCopy.shortcutHint}
                        </p>
                    )}
                </div>
            </div>

            {/* Honeypot: hidden from people, tempting to bots. */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                    id="contact-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>

            <button
                type="submit"
                disabled={pending}
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-base font-semibold text-white shadow-lg shadow-blue-950/20 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600 disabled:cursor-not-allowed disabled:bg-blue-600/70 dark:bg-blue-500 dark:hover:bg-blue-400 dark:disabled:bg-blue-500/70"
            >
                {pending ? (
                    <>
                        <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                        {formCopy.sending}
                    </>
                ) : (
                    <>
                        <Send size={18} aria-hidden="true" />
                        {formCopy.submit}
                    </>
                )}
            </button>

            <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                <Lock size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                {formCopy.privacy}
            </p>

            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                <Clock size={13} aria-hidden="true" />
                {formCopy.responseTime}
            </p>
        </form>
    );
}
