'use client';

import { Container } from '../layout/Container';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { ContactForm } from './ContactForm';

const CV_URL = '/ayoub_belyamane_cv.pdf';
const EMAIL = 'Belyamaneayoub1@gmail.com';

export function Contact() {
    const { copy } = useLanguage();

    return (
        <section id="contact" className="py-16 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-800 dark:to-neutral-900 sm:py-20">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500 p-6 text-white shadow-2xl sm:p-10 lg:p-12"
                >
                    <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
                    <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-black/10 blur-3xl" aria-hidden="true" />

                    <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-12">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                                {copy.contact.eyebrow}
                            </p>
                            <h2 className="mt-3 text-2xl font-bold sm:text-4xl">
                                {copy.contact.title}
                            </h2>
                            <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-50/90 sm:text-lg">
                                {copy.contact.description}
                            </p>
                            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium backdrop-blur-sm sm:text-sm">
                                <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
                                {copy.contact.availability}
                            </p>

                            <div className="mt-7 flex flex-col gap-3">
                                <a
                                    href={`mailto:${EMAIL}`}
                                    className="inline-flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-blue-700 shadow-sm transition-transform hover:-translate-y-0.5 sm:px-5 sm:py-3.5"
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
                                    className="inline-flex items-center justify-between gap-3 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25 sm:px-5 sm:py-3.5"
                                >
                                    <span className="inline-flex items-center gap-3">
                                        <Download size={18} aria-hidden="true" />
                                        {copy.contact.cvCta}
                                    </span>
                                    <ArrowUpRight size={18} aria-hidden="true" />
                                </a>
                            </div>

                            <div className="mt-6 flex items-center gap-3">
                                <a
                                    href="https://github.com/cajty"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="rounded-full bg-white/15 p-3 transition-colors hover:bg-white/25"
                                >
                                    <Github size={18} aria-hidden="true" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/belyamaneayoub"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="rounded-full bg-white/15 p-3 transition-colors hover:bg-white/25"
                                >
                                    <Linkedin size={18} aria-hidden="true" />
                                </a>
                                <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-blue-50/90">
                                    <MapPin size={16} aria-hidden="true" />
                                    {copy.contact.location}
                                </span>
                            </div>
                        </div>

                        <ContactForm email={EMAIL} />
                    </div>
                </motion.div>
            </Container>
        </section>
    );
}

export default Contact;
