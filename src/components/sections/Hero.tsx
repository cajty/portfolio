'use client';

import Image from 'next/image';
import {
    BookOpen,
    Brain,
    Code,
    Database,
    Download,
    Github,
    Globe,
    Linkedin,
    Mail,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAudience } from '../audience/AudienceProvider';

const CV_URL = '/documents/ayoub-belyamane-cv.pdf';

const primaryButton =
    'inline-flex min-h-11 items-center gap-2 rounded-md bg-primary-700 px-5 py-3 text-base font-bold text-white transition-colors hover:bg-primary-800';

const secondaryButton =
    'inline-flex min-h-11 items-center gap-2 rounded-md border border-neutral-400 bg-neutral-50 px-5 py-3 text-base font-bold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700';

interface SocialLink {
    icon: LucideIcon;
    url: string;
    label: string;
    external: boolean;
}

export function Hero() {
    const { copy } = useLanguage();
    const { view } = useAudience();
    const expertiseIcons: LucideIcon[] = [Globe, Code, Brain, Database];

    const socialLinks: SocialLink[] = [
        { icon: Github, url: 'https://github.com/cajty', label: 'GitHub', external: true },
        {
            icon: Linkedin,
            url: 'https://www.linkedin.com/in/belyamaneayoub',
            label: 'LinkedIn',
            external: true,
        },
        { icon: Mail, url: 'mailto:Belyamaneayoub1@gmail.com', label: 'Email', external: false },
    ];

    return (
        <section className="border-b border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900">
            <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                <p className="mb-0 inline-flex items-center rounded-md border border-neutral-300 bg-neutral-50 px-3 py-2 text-base font-bold text-neutral-800 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100">
                    {copy.hero.openToWork}
                </p>

                <p className="mb-0 mt-8 text-xl font-bold text-primary-700 dark:text-primary-300">
                    {copy.hero.greeting}
                </p>

                <div className="mt-3 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
                    <div className="max-w-prose">
                        <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-5xl">
                            {copy.hero.titleLead}{' '}
                            <span className="text-primary-700 dark:text-primary-300">
                                {copy.hero.titleAccent}
                            </span>
                        </h1>

                        <p className="mt-6 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                            {copy.hero.intro}
                        </p>

                        <ul className="mt-8 grid gap-4 border-t border-neutral-200 pt-6 dark:border-neutral-700 sm:grid-cols-2">
                            {copy.hero.expertise.map((item, index) => {
                                const Icon = expertiseIcons[index] || Code;

                                return (
                                    <li key={item.label} className="flex items-start gap-3">
                                        <Icon
                                            className="mt-1 h-5 w-5 shrink-0 text-primary-700 dark:text-primary-300"
                                            aria-hidden="true"
                                        />
                                        <div>
                                            <p className="mb-0 text-base font-bold text-neutral-900 dark:text-neutral-100">
                                                {item.label}
                                            </p>
                                            <p className="mb-0 text-base text-neutral-600 dark:text-neutral-300">
                                                {item.subtext}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            {view === 'engineer' ? (
                                <>
                                    <a href="#projects" className={primaryButton}>
                                        <BookOpen size={18} aria-hidden="true" />
                                        {copy.audience.hero.viewCaseStudies}
                                    </a>
                                    <a
                                        href="https://github.com/cajty"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={secondaryButton}
                                    >
                                        <Github size={18} aria-hidden="true" />
                                        {copy.projects.viewGithub}
                                        <span className="sr-only">
                                            {' '}
                                            ({copy.projects.opensInNewTab})
                                        </span>
                                    </a>
                                </>
                            ) : (
                                <>
                                    <a href={CV_URL} download className={primaryButton}>
                                        <Download size={18} aria-hidden="true" />
                                        {copy.contact.cvCta}
                                    </a>
                                    <a href="#contact" className={secondaryButton}>
                                        {copy.contact.cta}
                                    </a>
                                </>
                            )}
                        </div>

                        <ul className="mt-8 flex flex-wrap gap-3">
                            {socialLinks.map((social) => (
                                <li key={social.label}>
                                    <a
                                        href={social.url}
                                        {...(social.external
                                            ? { target: '_blank', rel: 'noopener noreferrer' }
                                            : {})}
                                        className={secondaryButton}
                                    >
                                        <social.icon size={18} aria-hidden="true" />
                                        {social.label}
                                        {social.external && (
                                            <span className="sr-only">
                                                {' '}
                                                ({copy.projects.opensInNewTab})
                                            </span>
                                        )}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:justify-self-end">
                        <Image
                            src="/ayoub-belyamane.webp"
                            alt={copy.hero.photoAlt}
                            width={900}
                            height={1350}
                            preload
                            sizes="(max-width: 1024px) 320px, 288px"
                            className="h-auto w-full max-w-xs rounded-lg border border-neutral-300 object-cover dark:border-neutral-700"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
