'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Download, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_SECTION_ORDER, type NavSectionId } from '../../lib/audience';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAudience } from '../audience/AudienceProvider';
import { AudienceSwitcher } from '../audience/AudienceSwitcher';
import { useReader } from '../reader/ReaderProvider';
import { BrandMark } from './BrandMark';

const CV_URL = '/documents/ayoub-belyamane-cv.pdf';

const navLinkClass =
    'inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-3 py-2 text-base font-bold text-neutral-800 transition-colors hover:bg-neutral-100 hover:text-primary-700 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-primary-300';

const iconButtonClass =
    'flex h-11 w-11 items-center justify-center rounded-md border border-neutral-300 text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-800';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { isDark, toggle } = useDarkMode();
    const { language, setLanguage, copy } = useLanguage();
    const { view } = useAudience();
    const { openOptions } = useReader();
    const pathname = usePathname();
    const isHome = pathname === '/';

    const navLabels: Record<NavSectionId, string> = {
        about: copy.nav.about,
        skills: copy.nav.skills,
        projects: copy.nav.projects,
        experience: copy.nav.experience,
        contact: copy.nav.contact,
    };

    const navItems = NAV_SECTION_ORDER[view].map((id) => ({
        id,
        label: navLabels[id],
        href: id === 'projects' ? '/projects' : `${isHome ? '' : '/'}#${id}`,
    }));

    const toggleLanguage = () => setLanguage(language === 'en' ? 'fr' : 'en');

    return (
        <header className="sticky top-0 z-40 border-b border-neutral-200 bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900">
            <nav
                aria-label={copy.nav.primaryNavigation}
                className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
            >
                <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2">
                    <Link
                        href="/"
                        aria-label={copy.nav.home}
                        className="flex min-h-11 items-center gap-2.5 rounded-md"
                    >
                        <BrandMark className="h-9 w-9 shrink-0" />
                        <span className="whitespace-nowrap text-xl font-bold text-neutral-900 dark:text-neutral-50">
                            <span className="sm:hidden">Ayoub</span>
                            <span className="hidden sm:inline">Ayoub Belyamane</span>
                        </span>
                    </Link>

                    <div className="hidden items-center gap-1 xl:flex">
                        <AudienceSwitcher />

                        <a
                            href={CV_URL}
                            download
                            className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md bg-primary-700 px-4 py-2 text-base font-bold text-white transition-colors hover:bg-primary-800"
                        >
                            <Download size={18} aria-hidden="true" />
                            <span>{copy.nav.downloadCv}</span>
                        </a>

                        <button
                            type="button"
                            onClick={toggleLanguage}
                            aria-label={copy.nav.switchLanguage}
                            className="flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-md border border-neutral-300 px-3 py-2 text-base font-bold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-800"
                        >
                            <Languages size={18} aria-hidden="true" />
                            <span>{language === 'en' ? 'FR' : 'EN'}</span>
                        </button>

                        <button
                            type="button"
                            onClick={toggle}
                            aria-label={copy.nav.toggleTheme}
                            aria-pressed={isDark}
                            className={iconButtonClass}
                        >
                            {isDark ? (
                                <Sun size={20} aria-hidden="true" />
                            ) : (
                                <Moon size={20} aria-hidden="true" />
                            )}
                        </button>
                    </div>

                    <div className="flex items-center gap-2 xl:hidden">
                        <AudienceSwitcher />
                        <button
                            type="button"
                            onClick={toggleLanguage}
                            aria-label={copy.nav.switchLanguage}
                            className="flex min-h-11 items-center gap-1.5 rounded-md border border-neutral-300 px-2.5 py-2 text-base font-bold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-800"
                        >
                            <Languages size={18} aria-hidden="true" />
                            <span>{language === 'en' ? 'FR' : 'EN'}</span>
                        </button>
                        <button
                            type="button"
                            onClick={toggle}
                            aria-label={copy.nav.toggleTheme}
                            aria-pressed={isDark}
                            className={iconButtonClass}
                        >
                            {isDark ? (
                                <Sun size={20} aria-hidden="true" />
                            ) : (
                                <Moon size={20} aria-hidden="true" />
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? copy.nav.closeMenu : copy.nav.openMenu}
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                            className={iconButtonClass}
                        >
                            {isOpen ? (
                                <X size={22} aria-hidden="true" />
                            ) : (
                                <Menu size={22} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>

                <div className="hidden border-t border-neutral-200 py-1 dark:border-neutral-700 xl:block">
                    <div className="flex flex-wrap items-center gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.id}
                                href={item.href}
                                aria-current={
                                    item.id === 'projects' && pathname.startsWith('/projects')
                                        ? 'page'
                                        : undefined
                                }
                                className={`${navLinkClass} ${
                                    item.id === 'projects' && pathname.startsWith('/projects')
                                        ? 'underline decoration-2 underline-offset-4'
                                        : ''
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <button
                            type="button"
                            onClick={openOptions}
                            className={navLinkClass}
                        >
                            {copy.nav.readingOptions}
                        </button>
                    </div>
                </div>

                {isOpen && (
                    <div
                        id="mobile-menu"
                        className="border-t border-neutral-200 py-3 dark:border-neutral-700 xl:hidden"
                    >
                        <div className="flex flex-col gap-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={
                                        item.id === 'projects' &&
                                        pathname.startsWith('/projects')
                                            ? 'page'
                                            : undefined
                                    }
                                    className={`${navLinkClass} ${
                                        item.id === 'projects' &&
                                        pathname.startsWith('/projects')
                                            ? 'underline decoration-2 underline-offset-4'
                                            : ''
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    openOptions();
                                }}
                                className={`${navLinkClass} justify-start`}
                            >
                                {copy.nav.readingOptions}
                            </button>
                            <a
                                href={CV_URL}
                                download
                                onClick={() => setIsOpen(false)}
                                className="flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-base font-bold text-primary-700 hover:bg-neutral-100 dark:text-primary-300 dark:hover:bg-neutral-800"
                            >
                                <Download size={18} aria-hidden="true" />
                                {copy.nav.downloadCv}
                            </a>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}

export default Navbar;
