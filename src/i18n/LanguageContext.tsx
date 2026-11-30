'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { translations } from './translations';
import type { Copy, Language } from './translations';
import { LANGUAGE_COOKIE, LANGUAGE_STORAGE_KEY } from './config';

interface LanguageContextValue {
    language: Language;
    setLanguage: (language: Language) => void;
    copy: Copy;
}

interface LanguageProviderProps {
    children: ReactNode;
    initialLanguage: Language;
    useStoredLanguage: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function persistLanguage(language: Language) {
    try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
        // localStorage can be unavailable in private mode; the cookie still works.
    }

    try {
        document.cookie = `${LANGUAGE_COOKIE}=${language}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
    } catch {
        // Ignore cookie failures; language still works for this session.
    }
}

export function LanguageProvider({
    children,
    initialLanguage,
    useStoredLanguage,
}: LanguageProviderProps) {
    const [language, setLanguage] = useState<Language>(initialLanguage);
    const isFirstRun = useRef(true);

    // Migration for visitors who chose a language before the cookie existed.
    useEffect(() => {
        if (!useStoredLanguage) {
            return;
        }

        try {
            const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
            if (saved === 'en' || saved === 'fr') {
                setLanguage(saved);
            }
        } catch {
            // localStorage can be unavailable in private mode; fall back to the server value.
        }
    }, [useStoredLanguage]);

    useEffect(() => {
        document.documentElement.lang = language;

        if (isFirstRun.current) {
            isFirstRun.current = false;
            return;
        }

        persistLanguage(language);
    }, [language]);

    const value = useMemo(
        () => ({ language, setLanguage, copy: translations[language] }),
        [language]
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage(): LanguageContextValue {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used inside a LanguageProvider');
    }
    return context;
}
