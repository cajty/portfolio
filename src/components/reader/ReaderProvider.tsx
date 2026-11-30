'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import type { ReactNode } from 'react';

export type ReaderScale = 'default' | 'large' | 'x-large';
export type ReaderTint = 'cream' | 'yellow' | 'blue';
export type ReaderFont = 'atkinson' | 'plain';

export interface ReaderOptions {
    scale: ReaderScale;
    tint: ReaderTint;
    font: ReaderFont;
}

export const READER_STORAGE_KEY = 'portfolio-reader-options';

const DEFAULT_OPTIONS: ReaderOptions = {
    scale: 'default',
    tint: 'cream',
    font: 'atkinson',
};

interface ReaderContextValue extends ReaderOptions {
    setScale: (scale: ReaderScale) => void;
    setTint: (tint: ReaderTint) => void;
    setFont: (font: ReaderFont) => void;
    reset: () => void;
    optionsOpen: boolean;
    openOptions: () => void;
    closeOptions: () => void;
}

const ReaderContext = createContext<ReaderContextValue | null>(null);

const SCALES: readonly ReaderScale[] = ['default', 'large', 'x-large'];
const TINTS: readonly ReaderTint[] = ['cream', 'yellow', 'blue'];
const FONTS: readonly ReaderFont[] = ['atkinson', 'plain'];

function isScale(value: unknown): value is ReaderScale {
    return typeof value === 'string' && (SCALES as readonly string[]).includes(value);
}

function isTint(value: unknown): value is ReaderTint {
    return typeof value === 'string' && (TINTS as readonly string[]).includes(value);
}

function isFont(value: unknown): value is ReaderFont {
    return typeof value === 'string' && (FONTS as readonly string[]).includes(value);
}

function readStoredOptions(): ReaderOptions {
    try {
        const parsed: unknown = JSON.parse(
            window.localStorage.getItem(READER_STORAGE_KEY) ?? '{}'
        );

        if (!parsed || typeof parsed !== 'object') {
            return DEFAULT_OPTIONS;
        }

        const record = parsed as Record<string, unknown>;

        return {
            scale: isScale(record.scale) ? record.scale : DEFAULT_OPTIONS.scale,
            tint: isTint(record.tint) ? record.tint : DEFAULT_OPTIONS.tint,
            font: isFont(record.font) ? record.font : DEFAULT_OPTIONS.font,
        };
    } catch {
        return DEFAULT_OPTIONS;
    }
}

function applyOptions(options: ReaderOptions) {
    const root = document.documentElement;

    if (options.scale === DEFAULT_OPTIONS.scale) {
        delete root.dataset.fontScale;
    } else {
        root.dataset.fontScale = options.scale;
    }

    if (options.tint === DEFAULT_OPTIONS.tint) {
        delete root.dataset.tint;
    } else {
        root.dataset.tint = options.tint;
    }

    if (options.font === DEFAULT_OPTIONS.font) {
        delete root.dataset.readerFont;
    } else {
        root.dataset.readerFont = options.font;
    }
}

function persistOptions(options: ReaderOptions) {
    try {
        window.localStorage.setItem(READER_STORAGE_KEY, JSON.stringify(options));
    } catch {
        // Storage can be unavailable in private mode; choices still apply for this session.
    }
}

export function ReaderProvider({ children }: { children: ReactNode }) {
    const [options, setOptions] = useState<ReaderOptions>(DEFAULT_OPTIONS);
    const optionsRef = useRef<ReaderOptions>(DEFAULT_OPTIONS);
    const [optionsOpen, setOptionsOpen] = useState(false);

    useEffect(() => {
        const stored = readStoredOptions();
        optionsRef.current = stored;
        setOptions(stored);
        applyOptions(stored);
    }, []);

    const update = useCallback((patch: Partial<ReaderOptions>) => {
        const next = { ...optionsRef.current, ...patch };
        optionsRef.current = next;
        setOptions(next);
        applyOptions(next);
        persistOptions(next);
    }, []);

    const setScale = useCallback((scale: ReaderScale) => update({ scale }), [update]);
    const setTint = useCallback((tint: ReaderTint) => update({ tint }), [update]);
    const setFont = useCallback((font: ReaderFont) => update({ font }), [update]);
    const reset = useCallback(() => update(DEFAULT_OPTIONS), [update]);
    const openOptions = useCallback(() => setOptionsOpen(true), []);
    const closeOptions = useCallback(() => setOptionsOpen(false), []);

    const value = useMemo<ReaderContextValue>(
        () => ({
            ...options,
            setScale,
            setTint,
            setFont,
            reset,
            optionsOpen,
            openOptions,
            closeOptions,
        }),
        [options, setScale, setTint, setFont, reset, optionsOpen, openOptions, closeOptions]
    );

    return <ReaderContext.Provider value={value}>{children}</ReaderContext.Provider>;
}

export function useReader(): ReaderContextValue {
    const context = useContext(ReaderContext);
    if (!context) {
        throw new Error('useReader must be used inside a ReaderProvider');
    }
    return context;
}
