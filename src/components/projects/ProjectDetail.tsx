'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    ExternalLink,
    Github,
    Globe,
    Play,
    Sparkles,
    Trophy,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { ProjectArtwork } from './ProjectArtwork';
import { getProject } from '@/data/projects';
import { useLanguage } from '../../i18n/LanguageContext';

export function ProjectDetail({ slug }: { slug: string }) {
    const { language, copy } = useLanguage();
    const project = getProject(slug);

    if (!project) return null;

    const content = project.copy[language];

    return (
        <article className="py-12 sm:py-16">
            <Container>
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 transition-colors hover:text-blue-600 dark:text-neutral-300 dark:hover:text-blue-400"
                >
                    <ArrowLeft size={16} aria-hidden="true" />
                    {copy.projects.backToProjects}
                </Link>

                <header className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500 p-6 text-white shadow-2xl sm:p-10">
                    <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
                    <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-black/10 blur-3xl" aria-hidden="true" />

                    <div className="relative z-10 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/90">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                                <Calendar size={13} aria-hidden="true" />
                                {project.date}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                                <Sparkles size={13} aria-hidden="true" />
                                {content.role}
                            </span>
                            {content.award && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/20 px-3 py-1 text-amber-100">
                                    <Trophy size={13} aria-hidden="true" />
                                    {content.award}
                                </span>
                            )}
                        </div>
                        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                            {content.context}
                        </p>
                        <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{project.name}</h1>
                        <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-50/90 sm:text-lg">
                            {content.tagline}
                        </p>
                    </div>

                    {project.visual && (
                        <div className="pointer-events-none absolute -bottom-4 right-0 hidden opacity-60 lg:block" aria-hidden="true">
                            <ProjectArtwork visual={project.visual} />
                        </div>
                    )}
                </header>

                {project.image && (
                    <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 shadow-lg dark:border-neutral-700">
                        <Image
                            src={project.image}
                            alt={`${project.name} dashboard`}
                            width={1280}
                            height={800}
                            preload
                            className="h-auto w-full"
                        />
                    </div>
                )}

                <div className="mt-10 max-w-4xl space-y-10">
                    <section>
                        <h2 className="text-xl font-bold sm:text-2xl">
                            {copy.projects.labels.challenge}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                            {content.caseStudy.challenge}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold sm:text-2xl">
                            {copy.projects.labels.approach}
                        </h2>
                        <ul className="mt-4 space-y-3">
                            {content.caseStudy.approach.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-2 text-base leading-relaxed text-neutral-600 dark:text-neutral-300"
                                >
                                    <span className="mt-0.5 text-blue-500" aria-hidden="true">▸</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold sm:text-2xl">
                            {copy.projects.labels.outcome}
                        </h2>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                            {content.caseStudy.outcome.map((item) => (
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
                        <h2 className="text-xl font-bold sm:text-2xl">
                            {copy.projects.labels.stack}
                        </h2>
                        <div className="mt-4 flex flex-wrap gap-2">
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

                    <div className="flex flex-wrap items-center gap-4 border-t border-neutral-200 pt-8 dark:border-neutral-700">
                        {project.githubUrl && (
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
                        )}
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                            >
                                <Globe size={16} aria-hidden="true" />
                                {copy.projects.viewLive}
                                <ExternalLink size={14} aria-hidden="true" />
                            </a>
                        )}
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:text-neutral-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
                            >
                                <Play size={16} aria-hidden="true" />
                                {copy.projects.watchDemo}
                                <ExternalLink size={14} aria-hidden="true" />
                            </a>
                        )}
                        <Link
                            href="/#contact"
                            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:text-neutral-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
                        >
                            {copy.projects.discussProject}
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </div>

                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                        <ArrowLeft size={16} aria-hidden="true" />
                        {copy.projects.viewAll}
                    </Link>
                </div>
            </Container>
        </article>
    );
}
