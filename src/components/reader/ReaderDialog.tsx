'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { MouseEvent, ReactNode, SyntheticEvent } from 'react';
import { Check, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReader, type ReaderScale } from './ReaderProvider';

function OptionButton({
    pressed,
    onClick,
    children,
}: {
    pressed: boolean;
    onClick: () => void;
    children: ReactNode;
}) {
    return (
        <button
            type="button"
            aria-pressed={pressed}
            onClick={onClick}
            className={`inline-flex min-h-11 flex-wrap items-center justify-center gap-2 rounded-md border px-3 py-2 text-base font-bold transition-colors ${
                pressed
                    ? 'border-primary-700 bg-primary-700 text-white'
                    : 'border-neutral-400 bg-neutral-50 text-neutral-900 hover:bg-neutral-100 dark:border-neutral-500 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700'
            }`}
        >
            {pressed && <Check size={16} aria-hidden="true" />}
            {children}
        </button>
    );
}

export function ReaderDialog() {
    const { copy } = useLanguage();
    const {
        scale,
        tint,
        font,
        setScale,
        setTint,
        setFont,
        reset,
        optionsOpen,
        closeOptions,
    } = useReader();
    const [status, setStatus] = useState('');

    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (optionsOpen) {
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
    }, [optionsOpen]);

    useEffect(() => {
        if (!optionsOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [optionsOpen]);

    const change = (label: string, action: () => void) => {
        action();
        setStatus(`${copy.reader.updatedLabel} ${label}`);
    };

    const sizeOptions: { value: ReaderScale; label: string }[] = [
        { value: 'default', label: copy.reader.sizes.default },
        { value: 'large', label: copy.reader.sizes.large },
        { value: 'x-large', label: copy.reader.sizes.xLarge },
    ];

    const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
        event.preventDefault();
        closeOptions();
    };

    const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target !== event.currentTarget) return;

        closeOptions();
    };

    return (
        <dialog
            id="reading-options"
            ref={dialogRef}
            tabIndex={-1}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            onCancel={handleCancel}
            onClick={handleBackdropClick}
            className="m-auto w-[calc(100%-1.5rem)] max-w-2xl rounded-lg border border-neutral-200 bg-neutral-50 p-0 text-neutral-900 shadow-xl backdrop:bg-neutral-950/50 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
        >
            <div className="max-h-[90dvh] overflow-y-auto p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                    <div className="prose-readable">
                        <h2 id={titleId} className="text-2xl font-bold">
                            {copy.reader.title}
                        </h2>
                        <p
                            id={descriptionId}
                            className="mb-0 mt-2 text-base leading-relaxed text-neutral-600 dark:text-neutral-300"
                        >
                            {copy.reader.description}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeOptions}
                        aria-label={copy.reader.close}
                        title={copy.reader.close}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700"
                    >
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <fieldset>
                        <legend className="text-base font-bold">{copy.reader.textSize}</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {sizeOptions.map((option) => (
                                <OptionButton
                                    key={option.value}
                                    pressed={scale === option.value}
                                    onClick={() =>
                                        change(option.label, () => setScale(option.value))
                                    }
                                >
                                    {option.label}
                                </OptionButton>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset>
                        <legend className="text-base font-bold">
                            {copy.reader.background}
                        </legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                            <OptionButton
                                pressed={tint === 'cream'}
                                onClick={() =>
                                    change(copy.reader.tints.cream, () => setTint('cream'))
                                }
                            >
                                {copy.reader.tints.cream}
                            </OptionButton>
                            <OptionButton
                                pressed={tint === 'yellow'}
                                onClick={() =>
                                    change(copy.reader.tints.yellow, () => setTint('yellow'))
                                }
                            >
                                {copy.reader.tints.yellow}
                            </OptionButton>
                            <OptionButton
                                pressed={tint === 'blue'}
                                onClick={() =>
                                    change(copy.reader.tints.blue, () => setTint('blue'))
                                }
                            >
                                {copy.reader.tints.blue}
                            </OptionButton>
                        </div>
                        <p className="mb-0 mt-2 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                            {copy.reader.tintHint}
                        </p>
                    </fieldset>

                    <fieldset>
                        <legend className="text-base font-bold">{copy.reader.font}</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                            <OptionButton
                                pressed={font === 'atkinson'}
                                onClick={() =>
                                    change(copy.reader.fonts.atkinson, () => setFont('atkinson'))
                                }
                            >
                                {copy.reader.fonts.atkinson}
                            </OptionButton>
                            <OptionButton
                                pressed={font === 'plain'}
                                onClick={() =>
                                    change(copy.reader.fonts.plain, () => setFont('plain'))
                                }
                            >
                                {copy.reader.fonts.plain}
                            </OptionButton>
                        </div>
                        <p className="mb-0 mt-2 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                            {copy.reader.fontHint}
                        </p>
                    </fieldset>
                </div>

                <div className="mt-6 flex justify-end border-t border-neutral-200 pt-4 dark:border-neutral-700">
                    <button
                        type="button"
                        onClick={() => change(copy.reader.reset, reset)}
                        className="min-h-11 rounded-md border border-neutral-400 bg-neutral-50 px-4 py-2 text-base font-bold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-500 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
                    >
                        {copy.reader.reset}
                    </button>
                </div>

                <p role="status" aria-live="polite" className="sr-only">
                    {status}
                </p>
            </div>
        </dialog>
    );
}

export default ReaderDialog;
