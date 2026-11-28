'use client';

import { Briefcase, ChevronDown, Code, Layers } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { AudienceView } from '@/lib/audience';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAudience } from './AudienceProvider';

const VIEW_ICONS: Record<AudienceView, LucideIcon> = {
    recruiter: Briefcase,
    engineer: Code,
    both: Layers,
};

export function AudienceSwitcher() {
    const { view, openChooser } = useAudience();
    const { copy } = useLanguage();

    const Icon = VIEW_ICONS[view];
    const currentLabel = copy.audience.labels[view];
    const label = `${copy.audience.control.changeView}: ${currentLabel}`;

    return (
        <button
            type="button"
            onClick={openChooser}
            aria-haspopup="dialog"
            aria-label={label}
            title={label}
            className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-2 text-sm font-semibold text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 xl:px-3"
        >
            <Icon size={18} aria-hidden="true" />
            <span className="hidden xl:inline">{currentLabel}</span>
            <ChevronDown size={14} className="hidden xl:block" aria-hidden="true" />
        </button>
    );
}
