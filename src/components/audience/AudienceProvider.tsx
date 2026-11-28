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
import {
    AUDIENCE_COOKIE,
    AUDIENCE_STORAGE_KEY,
    DEFAULT_AUDIENCE_VIEW,
    parseAudienceView,
    type AudienceView,
} from '@/lib/audience';

interface AudienceContextValue {
    view: AudienceView;
    chooserOpen: boolean;
    isFirstVisit: boolean;
    openChooser: () => void;
    closeChooser: () => void;
    chooseView: (next: AudienceView) => void;
}

interface AudienceProviderProps {
    initialView: AudienceView;
    initialPrompt: boolean;
    children: ReactNode;
}

const AudienceContext = createContext<AudienceContextValue | null>(null);

function readStoredView(): AudienceView | null {
    try {
        return parseAudienceView(window.localStorage.getItem(AUDIENCE_STORAGE_KEY));
    } catch {
        return null;
    }
}

function readCookieView(): AudienceView | null {
    try {
        const prefix = `${AUDIENCE_COOKIE}=`;
        const entry = document.cookie
            .split('; ')
            .find((row) => row.startsWith(prefix));

        return parseAudienceView(entry?.slice(prefix.length));
    } catch {
        return null;
    }
}

function readUrlView(): AudienceView | null {
    try {
        return parseAudienceView(new URLSearchParams(window.location.search).get('view'));
    } catch {
        return null;
    }
}

function writeStoredView(view: AudienceView): void {
    try {
        window.localStorage.setItem(AUDIENCE_STORAGE_KEY, view);
    } catch {
        // Storage can be unavailable in private mode; the cookie still works.
    }
}

function writeCookieView(view: AudienceView): void {
    try {
        const secure = window.location.protocol === 'https:' ? '; secure' : '';
        document.cookie = `${AUDIENCE_COOKIE}=${view}; path=/; max-age=31536000; samesite=lax${secure}`;
    } catch {
        // Ignore storage failures; the view still works for this session.
    }
}

function updateUrl(view: AudienceView): void {
    const url = new URL(window.location.href);

    if (view === 'both') {
        url.searchParams.delete('view');
    } else {
        url.searchParams.set('view', view);
    }

    // Sections move between views, so a section anchor may now point elsewhere.
    url.hash = '';
    window.history.replaceState(window.history.state, '', url);
}

function scrollToTop(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

export function AudienceProvider({
    initialView,
    initialPrompt,
    children,
}: AudienceProviderProps) {
    const [view, setView] = useState<AudienceView>(initialView);
    const [chooserOpen, setChooserOpen] = useState(false);
    const [isFirstVisit, setIsFirstVisit] = useState(initialPrompt);
    const initialized = useRef(false);

    useEffect(() => {
        if (initialized.current) return;
        initialized.current = true;

        if (!initialPrompt) return;

        // Cookies were unavailable server-side but localStorage may still
        // hold a choice (e.g. cookies blocked). Adopt it and skip the modal.
        const stored = readStoredView();
        if (stored) {
            setView(stored);
            writeCookieView(stored);
            setIsFirstVisit(false);
            return;
        }

        setChooserOpen(true);
    }, [initialPrompt]);

    useEffect(() => {
        const handlePopState = () => {
            const next =
                readUrlView() ?? readCookieView() ?? readStoredView() ?? DEFAULT_AUDIENCE_VIEW;
            setView(next);
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const chooseView = useCallback(
        (next: AudienceView) => {
            const changed = next !== view;

            setView(next);
            writeStoredView(next);
            writeCookieView(next);
            updateUrl(next);
            setChooserOpen(false);
            setIsFirstVisit(false);

            if (changed) {
                scrollToTop();
            }
        },
        [view]
    );

    const openChooser = useCallback(() => {
        setChooserOpen(true);
    }, []);

    const closeChooser = useCallback(() => {
        setChooserOpen(false);
    }, []);

    const value = useMemo<AudienceContextValue>(
        () => ({
            view,
            chooserOpen,
            isFirstVisit,
            openChooser,
            closeChooser,
            chooseView,
        }),
        [view, chooserOpen, isFirstVisit, openChooser, closeChooser, chooseView]
    );

    return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>;
}

export function useAudience(): AudienceContextValue {
    const context = useContext(AudienceContext);
    if (!context) {
        throw new Error('useAudience must be used inside an AudienceProvider');
    }
    return context;
}
