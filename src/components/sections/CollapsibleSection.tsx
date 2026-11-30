'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { SECTION_ORDER, type SectionId } from '@/lib/audience';
import { useAudience } from '../audience/AudienceProvider';
import { useLanguage } from '../../i18n/LanguageContext';

interface CollapsibleSectionProps {
    id: SectionId;
    label: string;
    header: ReactNode;
    children: ReactNode;
}

/**
 * Collapses a home-page section on small screens only. Desktop always shows
 * the content, so scanning and anchor navigation stay unchanged there.
 *
 * The first section in the current audience order starts open, and any
 * section targeted by a hash link opens when the hash changes.
 */
export function CollapsibleSection({
    id,
    label,
    header,
    children,
}: CollapsibleSectionProps) {
    const { view } = useAudience();
    const { copy } = useLanguage();
    const [open, setOpen] = useState(() => SECTION_ORDER[view][0] === id);
    const contentId = `${id}-content`;

    useEffect(() => {
        const openForHash = () => {
            if (window.location.hash === `#${id}`) {
                setOpen(true);
            }
        };

        // Next.js changes same-page hashes through pushState, which does not
        // fire hashchange. Catch the nav click itself so the target section is
        // open before the browser scrolls to it.
        const handleAnchorClick = (event: MouseEvent) => {
            if (!(event.target instanceof Element)) {
                return;
            }

            const href = event.target.closest('a[href]')?.getAttribute('href');

            if (href?.includes('#') && href.slice(href.indexOf('#')) === `#${id}`) {
                setOpen(true);
            }
        };

        openForHash();
        window.addEventListener('hashchange', openForHash);
        window.addEventListener('popstate', openForHash);
        document.addEventListener('click', handleAnchorClick);

        return () => {
            window.removeEventListener('hashchange', openForHash);
            window.removeEventListener('popstate', openForHash);
            document.removeEventListener('click', handleAnchorClick);
        };
    }, [id]);

    return (
        <>
            <div className="relative">
                <div className="pr-12 sm:pr-0">{header}</div>
                <button
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    aria-expanded={open}
                    aria-controls={contentId}
                    aria-label={`${open ? copy.a11y.collapseSection : copy.a11y.expandSection}: ${label}`}
                    className="group absolute inset-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-700 sm:hidden"
                >
                    <span className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-md border border-neutral-300 bg-neutral-50 text-neutral-700 transition-colors group-hover:bg-neutral-200 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-200 dark:group-hover:bg-neutral-700">
                        <ChevronDown
                            size={22}
                            aria-hidden="true"
                            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                        />
                    </span>
                </button>
            </div>
            <div id={contentId} className={open ? undefined : 'max-sm:hidden'}>
                {children}
            </div>
        </>
    );
}

export default CollapsibleSection;
