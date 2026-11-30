'use client';

import { ArrowUp } from 'lucide-react';
import { Container } from '../layout/Container';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReader } from '../reader/ReaderProvider';

export function Footer() {
    const { copy } = useLanguage();
    const { openOptions } = useReader();

    return (
        <footer className="border-t border-neutral-200 bg-neutral-50 py-8 dark:border-neutral-700 dark:bg-neutral-900">
            <Container className="flex flex-col gap-4 text-base text-neutral-600 dark:text-neutral-300 sm:flex-row sm:items-center sm:justify-between">
                <p className="mb-0">{copy.footer.rights}</p>
                <p className="mb-0">{copy.footer.built}</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <button
                        type="button"
                        onClick={openOptions}
                        className="inline-flex min-h-11 items-center rounded-md font-bold text-primary-700 underline underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
                    >
                        {copy.footer.readingOptions}
                    </button>
                    <a
                        href="#top"
                        className="inline-flex min-h-11 items-center gap-2 rounded-md font-bold text-primary-700 underline underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
                    >
                        <ArrowUp size={18} aria-hidden="true" />
                        {copy.footer.backToTop}
                    </a>
                </div>
            </Container>
        </footer>
    );
}

export default Footer;
