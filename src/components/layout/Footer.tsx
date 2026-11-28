'use client';

import { ArrowUp } from 'lucide-react';
import { Container } from '../layout/Container';
import { useLanguage } from '../../i18n/LanguageContext';

export function Footer() {
    const { copy } = useLanguage();

    return (
        <footer className="border-t border-neutral-200/70 bg-white py-6 dark:border-neutral-700/70 dark:bg-neutral-900 sm:py-8">
            <Container className="flex flex-col items-center justify-between gap-4 text-sm text-neutral-500 dark:text-neutral-400 sm:flex-row">
                <p>{copy.footer.rights}</p>
                <p>{copy.footer.built}</p>
                <a
                    href="#top"
                    className="inline-flex items-center gap-1.5 font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                    <ArrowUp size={14} aria-hidden="true" />
                    {copy.footer.backToTop}
                </a>
            </Container>
        </footer>
    );
}

export default Footer;
