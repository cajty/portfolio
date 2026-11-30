'use client';

import type { ReactNode } from 'react';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { ReaderProvider } from '@/components/reader/ReaderProvider';
import type { Language } from '@/i18n/translations';

interface ProvidersProps {
  children: ReactNode;
  initialLanguage: Language;
  useStoredLanguage: boolean;
}

export function Providers({ children, initialLanguage, useStoredLanguage }: ProvidersProps) {
  return (
    <LanguageProvider initialLanguage={initialLanguage} useStoredLanguage={useStoredLanguage}>
      <ReaderProvider>{children}</ReaderProvider>
    </LanguageProvider>
  );
}
