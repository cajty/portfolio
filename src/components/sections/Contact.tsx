'use client';

import { Container } from '../layout/Container';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

const CV_URL = '/documents/ayoub-belyamane-cv.pdf';
const EMAIL = 'Belyamaneayoub1@gmail.com';

export function Contact() {
    const { copy } = useLanguage();

    return (
        <section
            id="contact"
            className="bg-neutral-50 py-16 dark:bg-neutral-800 sm:py-20"
        >
            <Container>
                <div className="rounded-lg border border-neutral-200 bg-neutral-100 p-6 dark:border-neutral-700 dark:bg-neutral-800 sm:p-8">
                    <div className="prose-readable">
                        <p className="mb-0 text-base font-bold text-primary-700 dark:text-primary-300">
                            {copy.contact.eyebrow}
                        </p>
                        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                            {copy.contact.title}
                        </h2>
                        <p className="mt-4 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                            {copy.contact.description}
                        </p>
                        <p className="mb-0 flex items-start gap-2 rounded-md border border-success-300 bg-success-50 px-4 py-3 text-base text-success-900 dark:border-success-700 dark:bg-success-950 dark:text-success-100">
                            <span
                                className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-success-600 dark:bg-success-400"
                                aria-hidden="true"
                            />
                            {copy.contact.availability}
                        </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a
                            href={`mailto:${EMAIL}`}
                            className="inline-flex min-h-11 items-center justify-between gap-3 rounded-md bg-primary-700 px-5 py-3 text-base font-bold text-white transition-colors hover:bg-primary-800 sm:justify-start"
                        >
                            <span className="inline-flex items-center gap-3">
                                <Mail size={18} aria-hidden="true" />
                                {copy.contact.emailCta}
                            </span>
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                        <a
                            href={CV_URL}
                            download
                            className="inline-flex min-h-11 items-center justify-between gap-3 rounded-md border border-neutral-400 bg-neutral-50 px-5 py-3 text-base font-bold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700 sm:justify-start"
                        >
                            <span className="inline-flex items-center gap-3">
                                <Download size={18} aria-hidden="true" />
                                {copy.contact.cvCta}
                            </span>
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                    </div>

                    <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <li>
                            <a
                                href="https://github.com/cajty"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center gap-2 rounded-md text-base font-bold text-primary-700 underline underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
                            >
                                <Github size={18} aria-hidden="true" />
                                GitHub
                                <span className="sr-only"> ({copy.projects.opensInNewTab})</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://www.linkedin.com/in/belyamaneayoub"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center gap-2 rounded-md text-base font-bold text-primary-700 underline underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
                            >
                                <Linkedin size={18} aria-hidden="true" />
                                LinkedIn
                                <span className="sr-only"> ({copy.projects.opensInNewTab})</span>
                            </a>
                        </li>
                        <li className="inline-flex min-h-11 items-center gap-2 text-base text-neutral-700 dark:text-neutral-300">
                            <MapPin size={18} aria-hidden="true" />
                            {copy.contact.location}
                        </li>
                    </ul>
                </div>
            </Container>
        </section>
    );
}

export default Contact;
