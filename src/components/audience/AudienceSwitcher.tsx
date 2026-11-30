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
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-neutral-300 px-3 py-2 text-base font-bold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-800 xl:px-3"
        >
            <Icon size={18} aria-hidden="true" />
            <span className="hidden xl:inline">{currentLabel}</span>
            <ChevronDown size={16} className="hidden xl:block" aria-hidden="true" />
        </button>
    );
}
