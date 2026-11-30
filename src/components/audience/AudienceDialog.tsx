'use client';

import { useEffect, useId, useRef } from 'react';
import type { MouseEvent, SyntheticEvent } from 'react';
import { Briefcase, Check, Code, Layers, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AUDIENCE_VIEWS, type AudienceView } from '@/lib/audience';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAudience } from './AudienceProvider';

const OPTION_ICONS: Record<AudienceView, LucideIcon> = {
    recruiter: Briefcase,
    engineer: Code,
    both: Layers,
};

export function AudienceDialog() {
    const { view, chooserOpen, closeChooser, chooseView } = useAudience();
    const { copy } = useLanguage();
    const prompt = copy.audience.prompt;

    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (chooserOpen) {
            if (!dialog.open) {
                try {
                    dialog.showModal();
                } catch {
                    // showModal throws if the dialog is already open.
                }
            }
            dialog.focus();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [chooserOpen]);

    useEffect(() => {
        if (!chooserOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [chooserOpen]);

    const handleChoose = (next: AudienceView) => {
        chooseView(next);
    };

    const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
        event.preventDefault();
        closeChooser();
    };

    const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target !== event.currentTarget) return;

        closeChooser();
    };

    return (
        <dialog
            ref={dialogRef}
            tabIndex={-1}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            onCancel={handleCancel}
            onClick={handleBackdropClick}
            className="m-auto w-[calc(100%-1.5rem)] max-w-lg rounded-lg border border-neutral-200 bg-neutral-50 p-0 text-neutral-900 shadow-xl backdrop:bg-neutral-950/50 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
        >
            <div className="max-h-[90dvh] overflow-y-auto p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id={titleId} className="text-2xl font-bold">
                            {prompt.changeTitle}
                        </h2>
                        <p
                            id={descriptionId}
                            className="mb-0 mt-2 text-base leading-relaxed text-neutral-600 dark:text-neutral-300"
                        >
                            {prompt.changeDescription}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeChooser}
                        aria-label={prompt.close}
                        title={prompt.close}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700"
                    >
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>

                <div className="mt-5 space-y-3">
                    {AUDIENCE_VIEWS.map((option) => {
                        const optionCopy = copy.audience.options[option];
                        const Icon = OPTION_ICONS[option];
                        const isActive = view === option;

                        return (
                            <button
                                key={option}
                                type="button"
                                onClick={() => handleChoose(option)}
                                aria-pressed={isActive}
                                className={`flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
                                    isActive
                                        ? 'border-primary-700 bg-primary-50 dark:border-primary-400 dark:bg-primary-500/10'
                                        : 'border-neutral-300 bg-neutral-50 hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:hover:bg-neutral-700'
                                }`}
                            >
                                <span
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
                                        isActive
                                            ? 'bg-primary-700 text-white'
                                            : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200'
                                    }`}
                                    aria-hidden="true"
                                >
                                    <Icon size={18} />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-base font-bold">
                                        {optionCopy.label}
                                    </span>
                                    <span className="mt-1 block text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                                        {optionCopy.description}
                                    </span>
                                </span>
                                {isActive && (
                                    <Check
                                        size={18}
                                        className="ml-auto mt-1 shrink-0 text-primary-700 dark:text-primary-300"
                                        aria-hidden="true"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </dialog>
    );
}
