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
import { PlainText } from '../ui/PlainText';
import { getProject } from '@/data/projects';
import { useLanguage } from '../../i18n/LanguageContext';

const primaryButton =
    'inline-flex min-h-11 items-center gap-2 rounded-md bg-primary-700 px-5 py-3 text-base font-bold text-white transition-colors hover:bg-primary-800';

const secondaryButton =
    'inline-flex min-h-11 items-center gap-2 rounded-md border border-neutral-400 bg-neutral-50 px-5 py-3 text-base font-bold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700';

const textLink =
    'inline-flex min-h-11 items-center gap-2 rounded-md text-base font-bold text-primary-700 underline underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200';

export function ProjectDetail({ slug }: { slug: string }) {
    const { language, copy } = useLanguage();
    const project = getProject(slug);

    if (!project) return null;

    const content = project.copy[language];
    const named = (template: string) => template.replace('{name}', project.name);
    const recognition = project.recognition;
    const isPortraitRecognition = recognition?.orientation === 'portrait';
    const recognitionLabel =
        recognition?.linkLabel?.[language] ?? copy.projects.viewCertificate;

    return (
        <article className="py-12 sm:py-16">
            <Container>
                <Link href="/projects" className={textLink}>
                    <ArrowLeft size={18} aria-hidden="true" />
                    {copy.projects.backToProjects}
                </Link>

                <header className="mt-6 border-b border-neutral-200 pb-8 dark:border-neutral-700">
                    <p className="mb-0 text-base font-bold text-primary-700 dark:text-primary-300">
                        {content.context}
                    </p>
                    <h1 className="mt-2 text-4xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-5xl">
                        {project.name}
                    </h1>
                    <p className="mt-4 max-w-prose text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {content.tagline}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base text-neutral-600 dark:text-neutral-300">
                        <li className="inline-flex items-center gap-2">
                            <Calendar size={16} aria-hidden="true" />
                            {project.date[language]}
                        </li>
                        <li className="inline-flex items-center gap-2">
                            <Sparkles size={16} aria-hidden="true" />
                            {content.role}
                        </li>
                        {content.award && (
                            <li className="inline-flex items-center gap-2">
                                <Trophy size={16} aria-hidden="true" />
                                {content.award}
                            </li>
                        )}
                    </ul>
                </header>

                {project.image && (
                    <Image
                        src={project.image}
                        alt={project.name}
                        width={1280}
                        height={800}
                        sizes="(min-width: 1152px) 1152px, 100vw"
                        className="mt-8 h-auto w-full rounded-lg border border-neutral-200 dark:border-neutral-700"
                    />
                )}

                <div className="mt-10 max-w-prose space-y-10">
                    <section aria-labelledby="challenge-heading">
                        <h2 id="challenge-heading" className="text-2xl font-bold">
                            {copy.projects.labels.challenge}
                        </h2>
                        <p className="mt-3 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                            {content.caseStudy.challenge}
                        </p>
                    </section>

                    <section aria-labelledby="approach-heading">
                        <h2 id="approach-heading" className="text-2xl font-bold">
                            {copy.projects.labels.approach}
                        </h2>
                        <ul className="mt-3 list-disc space-y-3 pl-5 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                            {content.caseStudy.approach.map((item) => (
                                <li key={item}>
                                    <PlainText text={item} />
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section aria-labelledby="outcome-heading">
                        <h2 id="outcome-heading" className="text-2xl font-bold">
                            {copy.projects.labels.outcome}
                        </h2>
                        <ul className="mt-3 space-y-3">
                            {content.caseStudy.outcome.map((item) => (
                                <li
                                    key={item}
                                    className="rounded-md border border-primary-200 bg-primary-50 p-4 text-base leading-relaxed text-neutral-800 dark:border-primary-800 dark:bg-primary-950 dark:text-neutral-100"
                                >
                                    <PlainText text={item} />
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section aria-labelledby="stack-heading">
                        <h2 id="stack-heading" className="text-2xl font-bold">
                            {copy.projects.labels.stack}
                        </h2>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <li
                                    key={tech}
                                    className="rounded-md border border-neutral-300 bg-neutral-100 px-3 py-1 text-base text-neutral-800 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-100"
                                >
                                    {tech}
                                </li>
                            ))}
                        </ul>
                    </section>

                    {recognition && (
                        <section aria-labelledby="recognition-heading">
                            <h2
                                id="recognition-heading"
                                className="flex items-center gap-3 text-2xl font-bold"
                            >
                                <Trophy
                                    size={22}
                                    className="shrink-0 text-warning-700 dark:text-warning-300"
                                    aria-hidden="true"
                                />
                                {copy.projects.labels.recognition}
                            </h2>
                            <figure className="mt-4">
                                <a
                                    href={recognition.file ?? recognition.image}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block overflow-hidden rounded-lg border border-neutral-300 bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800"
                                >
                                    <span
                                        className={`relative block ${
                                            isPortraitRecognition ? 'aspect-[3/4]' : 'aspect-[4/3]'
                                        }`}
                                    >
                                        <Image
                                            src={recognition.image}
                                            alt={recognition.title[language]}
                                            fill
                                            sizes="(min-width: 1152px) 720px, 100vw"
                                            className={
                                                recognition.fit === 'cover'
                                                    ? 'object-cover'
                                                    : 'object-contain p-3 sm:p-4'
                                            }
                                        />
                                    </span>
                                    <span className="sr-only">
                                        {' '}
                                        ({copy.projects.opensInNewTab})
                                    </span>
                                </a>
                                <figcaption className="mt-3 text-base font-bold text-neutral-800 dark:text-neutral-200">
                                    {recognition.title[language]}
                                </figcaption>
                            </figure>
                            <p className="mt-3 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                                {recognition.description[language]}
                            </p>
                            <a
                                href={recognition.file ?? recognition.image}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${secondaryButton} mt-4`}
                            >
                                {recognitionLabel}
                                <ExternalLink size={18} aria-hidden="true" />
                                <span className="sr-only">
                                    {' '}
                                    ({copy.projects.opensInNewTab})
                                </span>
                            </a>
                        </section>
                    )}

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-neutral-200 pt-8 dark:border-neutral-700">
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={primaryButton}
                            >
                                <Github size={18} aria-hidden="true" />
                                {named(copy.projects.named.viewGithub)}
                                <span className="sr-only">
                                    {' '}
                                    ({copy.projects.opensInNewTab})
                                </span>
                            </a>
                        )}
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={primaryButton}
                            >
                                <Globe size={18} aria-hidden="true" />
                                {named(copy.projects.named.viewLive)}
                                <span className="sr-only">
                                    {' '}
                                    ({copy.projects.opensInNewTab})
                                </span>
                            </a>
                        )}
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={secondaryButton}
                            >
                                <Play size={18} aria-hidden="true" />
                                {named(copy.projects.named.watchDemo)}
                                <span className="sr-only">
                                    {' '}
                                    ({copy.projects.opensInNewTab})
                                </span>
                            </a>
                        )}
                        <Link href="/#contact" className={secondaryButton}>
                            {copy.projects.discussProject}
                            <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                    </div>

                    <Link href="/projects" className={textLink}>
                        <ArrowLeft size={18} aria-hidden="true" />
                        {copy.projects.viewAll}
                    </Link>
                </div>
            </Container>
        </article>
    );
}
