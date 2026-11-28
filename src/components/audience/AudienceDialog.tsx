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
    const { view, chooserOpen, isFirstVisit, closeChooser, chooseView } = useAudience();
    const { copy } = useLanguage();
    const prompt = copy.audience.prompt;

    const dialogRef = useRef<HTMLDialogElement>(null);
    const focusMainOnClose = useRef(false);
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

    useEffect(() => {
        if (chooserOpen || !focusMainOnClose.current) return;

        focusMainOnClose.current = false;
        const frame = window.requestAnimationFrame(() => {
            document.getElementById('main')?.focus();
        });

        return () => window.cancelAnimationFrame(frame);
    }, [chooserOpen]);

    const handleChoose = (next: AudienceView) => {
        if (isFirstVisit) {
            focusMainOnClose.current = true;
        }
        chooseView(next);
    };

    const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
        event.preventDefault();

        if (isFirstVisit) {
            focusMainOnClose.current = true;
            chooseView('both');
        } else {
            closeChooser();
        }
    };

    const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target !== event.currentTarget) return;

        if (isFirstVisit) {
            focusMainOnClose.current = true;
            chooseView('both');
        } else {
            closeChooser();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            tabIndex={-1}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            onCancel={handleCancel}
            onClick={handleBackdropClick}
            className="m-auto w-[calc(100%-1.5rem)] max-w-lg rounded-2xl bg-white p-0 text-neutral-900 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm focus:outline-none dark:bg-neutral-900 dark:text-neutral-100"
        >
            <div className="max-h-[90dvh] overflow-y-auto p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id={titleId} className="text-xl font-bold sm:text-2xl">
                            {isFirstVisit ? prompt.firstVisitTitle : prompt.changeTitle}
                        </h2>
                        <p
                            id={descriptionId}
                            className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300"
                        >
                            {isFirstVisit
                                ? prompt.firstVisitDescription
                                : prompt.changeDescription}
                        </p>
                    </div>

                    {!isFirstVisit && (
                        <button
                            type="button"
                            onClick={closeChooser}
                            aria-label={prompt.close}
                            title={prompt.close}
                            className="shrink-0 rounded-full p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    )}
                </div>

                <div className="mt-5 space-y-2.5">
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
                                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                                    isActive
                                        ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-500/10'
                                        : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-700 dark:hover:border-neutral-600 dark:hover:bg-neutral-800/60'
                                }`}
                            >
                                <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                                        isActive
                                            ? 'bg-blue-600 text-white dark:bg-blue-500'
                                            : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300'
                                    }`}
                                    aria-hidden="true"
                                >
                                    <Icon size={17} />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-sm font-semibold">
                                        {optionCopy.label}
                                    </span>
                                    <span className="mt-0.5 block text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                                        {optionCopy.description}
                                    </span>
                                </span>
                                {isActive && (
                                    <Check
                                        size={17}
                                        className="ml-auto mt-1 shrink-0 text-blue-600 dark:text-blue-400"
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
