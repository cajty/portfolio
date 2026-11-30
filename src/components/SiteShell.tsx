'use client';

import type { ReactNode } from 'react';
import type { AudienceView } from '@/lib/audience';
import { AudienceProvider, useAudience } from './audience/AudienceProvider';
import { AudienceDialog } from './audience/AudienceDialog';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { ReaderDialog } from './reader/ReaderDialog';
import { useLanguage } from '../i18n/LanguageContext';

interface SiteShellProps {
    initialView: AudienceView;
    children: ReactNode;
}

export function SiteShell({ initialView, children }: SiteShellProps) {
    return (
        <AudienceProvider initialView={initialView}>
            <SiteShellContent>{children}</SiteShellContent>
            <AudienceDialog />
        </AudienceProvider>
    );
}

function SiteShellContent({ children }: { children: ReactNode }) {
    const { copy } = useLanguage();
    const { view } = useAudience();

    return (
        <div
            id="top"
            data-view={view}
            className="min-h-screen bg-neutral-100 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
        >
            <a href="#main" className="skip-link">
                {copy.a11y.skipToContent}
            </a>
            <Navbar />
            <main id="main" tabIndex={-1} className="focus:outline-none">
                {children}
            </main>
            <Footer />
            <ReaderDialog />
            <div className="sr-only" role="status" aria-live="polite">
                {copy.audience.announcements[view]}
            </div>
        </div>
    );
}
