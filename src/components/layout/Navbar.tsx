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

const CV_URL = '/ayoub_belyamane_cv.pdf';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { isDark, toggle } = useDarkMode();
    const { language, setLanguage, copy } = useLanguage();
    const { view } = useAudience();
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
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm dark:bg-neutral-900/80">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center">
                        <Link
                            href="/"
                            aria-label={copy.nav.home}
                            className="text-xl font-bold text-primary-600 dark:text-primary-400"
                        >
                            cajty
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:block">
                        <div className="ml-10 flex items-center space-x-4 xl:space-x-6">
                            {navItems.map((item) => (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    aria-current={
                                        item.id === 'projects' && pathname.startsWith('/projects')
                                            ? 'page'
                                            : undefined
                                    }
                                    className="text-sm font-medium text-neutral-600 hover:text-primary-600 dark:text-neutral-300 dark:hover:text-primary-400"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <AudienceSwitcher />
                            <a
                                href={CV_URL}
                                download
                                className="flex items-center space-x-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600"
                            >
                                <Download size={16} aria-hidden="true" />
                                <span>{copy.nav.downloadCv}</span>
                            </a>
                            <button
                                onClick={toggleLanguage}
                                aria-label={copy.nav.switchLanguage}
                                className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                            >
                                <Languages size={18} aria-hidden="true" />
                                <span>{language === 'en' ? 'FR' : 'EN'}</span>
                            </button>
                            <button
                                onClick={toggle}
                                aria-label={copy.nav.toggleTheme}
                                className="rounded-full p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            >
                                {isDark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center gap-2 lg:hidden">
                        <AudienceSwitcher />
                        <button
                            onClick={toggleLanguage}
                            aria-label={copy.nav.switchLanguage}
                            className="flex items-center gap-1 rounded-full px-2 py-2 text-sm font-semibold text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        >
                            <Languages size={18} aria-hidden="true" />
                            <span>{language === 'en' ? 'FR' : 'EN'}</span>
                        </button>
                        <button
                            onClick={toggle}
                            aria-label={copy.nav.toggleTheme}
                            className="rounded-full p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                            {isDark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? copy.nav.closeMenu : copy.nav.openMenu}
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                            className="inline-flex items-center justify-center rounded-md p-2"
                        >
                            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="lg:hidden" id="mobile-menu">
                        <div className="-mx-4 max-h-[calc(100dvh-4rem)] overflow-y-auto space-y-1 border-t border-neutral-200 bg-white px-6 pb-4 pt-2 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
                            {navItems.map((item) => (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={
                                        item.id === 'projects' && pathname.startsWith('/projects')
                                            ? 'page'
                                            : undefined
                                    }
                                    className="block rounded-md px-3 py-2 text-base font-medium text-neutral-600 hover:bg-neutral-100 hover:text-primary-600 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-primary-400"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <a
                                href={CV_URL}
                                download
                                onClick={() => setIsOpen(false)}
                                className="flex w-full items-center space-x-2 rounded-md px-3 py-2 text-base font-medium text-primary-600 hover:bg-neutral-100 dark:text-primary-400 dark:hover:bg-neutral-800"
                            >
                                <Download size={16} aria-hidden="true" />
                                <span>{copy.nav.downloadCv}</span>
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
