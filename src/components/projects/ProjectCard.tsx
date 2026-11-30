'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowRight,
    Calendar,
    ExternalLink,
    Github,
    Globe,
    Play,
    Sparkles,
    Trophy,
} from 'lucide-react';
import type { Project } from '@/data/projects';
import { PlainText } from '../ui/PlainText';
import { useLanguage } from '../../i18n/LanguageContext';

interface ProjectCardProps {
    project: Project;
}

const primaryButton =
    'inline-flex min-h-11 items-center gap-2 rounded-md bg-primary-700 px-4 py-2.5 text-base font-bold text-white transition-colors hover:bg-primary-800';

const secondaryLink =
    'inline-flex min-h-11 items-center gap-2 rounded-md text-base font-bold text-primary-700 underline underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200';

export function ProjectCard({ project }: ProjectCardProps) {
    const { language, copy } = useLanguage();
    const content = project.copy[language];
    const named = (template: string) => template.replace('{name}', project.name);

    const externalLinks = [
        project.githubUrl
            ? {
                  href: project.githubUrl,
                  label: named(copy.projects.named.viewGithub),
                  icon: Github,
              }
            : null,
        project.liveUrl
            ? {
                  href: project.liveUrl,
                  label: named(copy.projects.named.viewLive),
                  icon: Globe,
              }
            : null,
        project.demoUrl
            ? {
                  href: project.demoUrl,
                  label: named(copy.projects.named.watchDemo),
                  icon: Play,
              }
            : null,
    ].filter((link): link is NonNullable<typeof link> => link !== null);

    return (
        <article className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800">
            {project.image && (
                <div className="border-b border-neutral-200 dark:border-neutral-700">
                    <Image
                        src={project.image}
                        alt={project.name}
                        width={1280}
                        height={800}
                        sizes="(min-width: 1152px) 1152px, 100vw"
                        className="aspect-[16/10] w-full object-cover object-top"
                    />
                </div>
            )}

            <div className="p-5 sm:p-6">
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-base text-neutral-600 dark:text-neutral-300">
                    <li className="inline-flex items-center gap-1.5">
                        <Calendar size={16} aria-hidden="true" />
                        {project.date[language]}
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                        <Sparkles size={16} aria-hidden="true" />
                        {content.role}
                    </li>
                </ul>

                <h3 className="mt-3 text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {project.name}
                </h3>
                <p className="mt-1 max-w-prose text-lg font-bold text-neutral-700 dark:text-neutral-200">
                    {content.tagline}
                </p>
                <p className="mt-2 max-w-prose text-base text-neutral-600 dark:text-neutral-300">
                    {content.context}
                </p>

                {content.award && (
                    <p className="mt-3 flex max-w-prose items-start gap-2 rounded-md border border-warning-300 bg-warning-50 px-3 py-2 text-base font-bold text-warning-800 dark:border-warning-700 dark:bg-warning-950 dark:text-warning-200">
                        <Trophy size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                        {content.award}
                    </p>
                )}

                <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {content.highlights.map((highlight) => (
                        <li key={highlight}>
                            <PlainText text={highlight} />
                        </li>
                    ))}
                </ul>

                <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <li
                            key={tech}
                            className="rounded-md border border-neutral-300 bg-neutral-100 px-3 py-1 text-base text-neutral-800 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-100"
                        >
                            {tech}
                        </li>
                    ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link
                        href={`/projects/${project.slug}`}
                        className={primaryButton}
                    >
                        {named(copy.projects.named.readCaseStudy)}
                        <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                    {externalLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={secondaryLink}
                        >
                            <link.icon size={18} aria-hidden="true" />
                            {link.label}
                            <ExternalLink size={16} aria-hidden="true" />
                            <span className="sr-only"> ({copy.projects.opensInNewTab})</span>
                        </a>
                    ))}
                </div>
            </div>
        </article>
    );
}

export default ProjectCard;
