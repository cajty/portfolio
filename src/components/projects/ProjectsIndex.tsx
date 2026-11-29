'use client';

import { Github } from 'lucide-react';
import { Container } from '../layout/Container';
import { ProjectCard } from './ProjectCard';
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '../../i18n/LanguageContext';

export function ProjectsIndex() {
    const { copy } = useLanguage();

    return (
        <div className="py-16 sm:py-24">
            <Container>
                <div className="max-w-3xl">
                    <h1 className="text-3xl font-bold sm:text-4xl">{copy.projects.pageTitle}</h1>
                    <p className="mt-3 max-w-2xl text-base text-neutral-600 dark:text-neutral-400 sm:mt-4 sm:text-lg">
                        {copy.projects.pageSubtitle}
                    </p>
                </div>

                <div className="mt-10 grid gap-6 sm:gap-8 lg:grid-cols-2">
                    {PROJECTS.map((project, index) => (
                        <ProjectCard key={project.slug} project={project} index={index} />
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
                    </a>
                </div>
            </Container>
        </div>
    );
}
