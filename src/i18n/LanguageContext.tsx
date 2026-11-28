'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { translations } from './translations';
import type { Copy, Language } from './translations';

interface LanguageContextValue {
    language: Language;
    setLanguage: (language: Language) => void;
    copy: Copy;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = 'portfolio-language';

export function LanguageProvider({ children }: { children: ReactNode }) {
    // Start with English so the server and first client render match; the
    // persisted choice is applied right after hydration.
    const [language, setLanguage] = useState<Language>('en');
    const isFirstRun = useRef(true);

    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            if (saved === 'en' || saved === 'fr') {
                setLanguage(saved);
            }
        } catch {
            // localStorage can be unavailable in private mode; fall back to English.
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = language;

        if (isFirstRun.current) {
            isFirstRun.current = false;
            return;
        }

        try {
            window.localStorage.setItem(STORAGE_KEY, language);
        } catch {
            // Ignore storage failures; language still works for this session.
        }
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
