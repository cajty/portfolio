'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Container } from '../layout/Container';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Trophy, Sparkles, Calendar, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { Copy } from '../../i18n/translations';

type Project = Copy['projects']['items'][number];

function PayMatchVisual() {
    return (
        <svg viewBox="0 0 320 170" className="h-32 w-52" fill="none" aria-hidden="true">
            <rect x="18" y="26" width="84" height="118" rx="10" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
            <path d="M36 52h48M36 68h48M36 84h30" stroke="white" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="218" y="26" width="84" height="118" rx="10" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
            <path d="M236 52h48M236 68h48M236 84h30" stroke="white" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M102 62c34 0 34 46 68 46h48" stroke="white" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="6 6" />
            <path d="M102 108c34 0 34-46 68-46h48" stroke="white" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="160" cy="85" r="21" fill="white" fillOpacity="0.18" stroke="white" strokeOpacity="0.65" strokeWidth="2" />
            <path d="M151 85l6 6 12-13" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="160" cy="62" r="5" fill="#67e8f9" />
            <circle cx="160" cy="108" r="5" fill="#93c5fd" />
        </svg>
    );
}

function OmniWatchVisual() {
    return (
        <svg viewBox="0 0 320 170" className="h-32 w-52" fill="none" aria-hidden="true">
            <path d="M18 100h34l12-38 16 76 18-56 15 34 13-52 16 66 17-40 15 22 14-12h60" stroke="white" strokeOpacity="0.75" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M18 134h284" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
            <circle cx="64" cy="62" r="5" fill="#67e8f9" />
            <circle cx="128" cy="116" r="5" fill="#fbbf24" />
            <circle cx="223" cy="64" r="5" fill="#67e8f9" />
            <path d="M246 130a38 38 0 0 1 70 0" stroke="white" strokeOpacity="0.35" strokeWidth="8" strokeLinecap="round" />
            <path d="M246 130a38 38 0 0 1 54-33" stroke="#67e8f9" strokeOpacity="0.85" strokeWidth="8" strokeLinecap="round" />
            <circle cx="281" cy="130" r="5" fill="white" />
        </svg>
    );
}

function ProjectCard({ project, index, onOpenCaseStudy }: {
    project: Project;
    index: number;
    onOpenCaseStudy: () => void;
}) {
    const { copy } = useLanguage();

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5, ease: 'easeOut' }}
            viewport={{ once: true, margin: '-100px' }}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-neutral-700/70 dark:bg-neutral-800/80"
        >
            {/* Header */}
            <div className="relative min-h-[160px] overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 p-5 text-white sm:min-h-[190px] sm:p-6">
                <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
                <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-black/10 blur-2xl" aria-hidden="true" />

                <div className="relative z-10 max-w-[65%]">
                    <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-white/90">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                            <Calendar size={13} aria-hidden="true" />
                            {project.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                            <Sparkles size={13} aria-hidden="true" />
                            {project.role}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold sm:text-2xl">{project.name}</h3>
                    <p className="mt-1 text-sm text-white/90">{project.tagline}</p>
                </div>

                <div className="pointer-events-none absolute bottom-2 right-4 hidden opacity-70 sm:block" aria-hidden="true">
                    {project.name === 'PayMatch AI' ? <PayMatchVisual /> : <OmniWatchVisual />}
                </div>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col gap-4 p-5 sm:gap-5 sm:p-6">
                <div className="space-y-2">
                    <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                        {project.context}
                    </p>
                    {project.award && (
                        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                            <Trophy size={14} aria-hidden="true" />
                            {project.award}
                        </span>
                    )}
                </div>

                <ul className="space-y-3">
                    {project.highlights.map((highlight) => (
                        <li
                            key={highlight}
                            className="flex items-start gap-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300"
                        >
                            <span className="mt-0.5 text-blue-500" aria-hidden="true">▸</span>
                            <span>{highlight}</span>
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-600 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-neutral-700 dark:bg-neutral-900/50 dark:text-neutral-300 dark:hover:border-blue-400 dark:hover:text-blue-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
                    <button
                        onClick={onOpenCaseStudy}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                        {copy.projects.readCaseStudy}
                        <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                        <Github size={16} aria-hidden="true" />
                        {copy.projects.viewGithub}
                        <ExternalLink size={14} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </motion.article>
    );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
    const { copy } = useLanguage();
    const closeRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
                return;
            }
            if (event.key !== 'Tab') return;

            const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled])'
            );
            if (!focusable || focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return createPortal(
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-4"
            onMouseDown={onClose}
            role="presentation"
        >
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="case-study-title"
                className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-neutral-900"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 p-5 pr-14 text-white sm:p-8 sm:pr-16">
                    <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
                    <button
                        ref={closeRef}
                        onClick={onClose}
                        aria-label={copy.projects.close}
                        className="absolute right-3 top-3 rounded-full bg-white/15 p-3 text-white transition-colors hover:bg-white/25 sm:right-4 sm:top-4"
                    >
                        <X size={20} aria-hidden="true" />
                    </button>
                    <p className="text-xs font-medium uppercase tracking-wider text-white/80">{project.context}</p>
                    <h3 id="case-study-title" className="mt-2 text-2xl font-bold sm:text-3xl">{project.name}</h3>
                    <p className="mt-1 text-white/90">{project.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-white/90">
                        <span className="rounded-full bg-white/15 px-3 py-1">{project.date}</span>
                        <span className="rounded-full bg-white/15 px-3 py-1">{project.role}</span>
                        {project.award && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/20 px-3 py-1 text-amber-100">
                                <Trophy size={13} aria-hidden="true" />
                                {project.award}
                            </span>
                        )}
                    </div>
                </div>

                <div className="space-y-6 p-5 sm:space-y-8 sm:p-8">
                    <section>
                        <h4 className="mb-2 text-base font-semibold text-neutral-900 dark:text-neutral-100 sm:text-lg">
                            {copy.projects.labels.challenge}
                        </h4>
                        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-base">
                            {project.caseStudy.challenge}
                        </p>
                    </section>

                    <section>
                        <h4 className="mb-3 text-base font-semibold text-neutral-900 dark:text-neutral-100 sm:text-lg">
                            {copy.projects.labels.approach}
                        </h4>
                        <ul className="space-y-3">
                            {project.caseStudy.approach.map((item) => (
                                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-base">
                                    <span className="mt-0.5 text-blue-500" aria-hidden="true">▸</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h4 className="mb-3 text-base font-semibold text-neutral-900 dark:text-neutral-100 sm:text-lg">
                            {copy.projects.labels.outcome}
                        </h4>
                        <ul className="grid gap-3 sm:grid-cols-3">
                            {project.caseStudy.outcome.map((item) => (
                                <li
                                    key={item}
                                    className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-sm leading-relaxed text-neutral-700 dark:border-blue-900/60 dark:bg-blue-900/20 dark:text-neutral-200"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h4 className="mb-3 text-base font-semibold text-neutral-900 dark:text-neutral-100 sm:text-lg">
                            {copy.projects.labels.stack}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </section>

                    <div className="flex flex-wrap items-center gap-4 border-t border-neutral-200 pt-6 dark:border-neutral-700">
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                        >
                            <Github size={16} aria-hidden="true" />
                            {copy.projects.viewGithub}
                            <ExternalLink size={14} aria-hidden="true" />
                        </a>
                        <button
                            onClick={onClose}
                            className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:text-neutral-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
                        >
                            {copy.projects.close}
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}

export function Projects() {
    const { copy } = useLanguage();
    const [activeProject, setActiveProject] = useState<Project | null>(null);
    const closeCaseStudy = useCallback(() => setActiveProject(null), []);

    return (
        <section id="projects" className="py-16 bg-neutral-200/50 dark:bg-neutral-200/5 sm:py-20">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 max-w-3xl text-left"
                >
                    <h2 className="text-3xl font-bold sm:text-4xl">{copy.projects.title}</h2>
                    <p className="mt-3 max-w-2xl text-base text-neutral-600 dark:text-neutral-400 sm:mt-4 sm:text-lg">
                        {copy.projects.subtitle}
                    </p>
                </motion.div>

                <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
                    {copy.projects.items.map((project, index) => (
                        <ProjectCard
                            key={project.name}
                            project={project}
                            index={index}
                            onOpenCaseStudy={() => setActiveProject(project)}
                        />
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <a
                        href="https://github.com/cajty"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition-all hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:border-blue-400 dark:hover:text-blue-300"
                    >
                        <Github size={18} aria-hidden="true" />
                        {copy.projects.more}
                        <ExternalLink size={14} aria-hidden="true" />
                    </a>
                </div>
            </Container>

            {activeProject && (
                <CaseStudyModal project={activeProject} onClose={closeCaseStudy} />
            )}
        </section>
    );
}

export default Projects;
