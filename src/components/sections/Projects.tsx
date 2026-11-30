'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { CollapsibleSection } from './CollapsibleSection';
import { ProjectCard } from '../projects/ProjectCard';
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '../../i18n/LanguageContext';

export function Projects() {
    const { copy } = useLanguage();
    const featured = PROJECTS.slice(0, 2);

    return (
        <section
            id="projects"
            className="border-b border-neutral-200 bg-neutral-100 py-16 dark:border-neutral-700 dark:bg-neutral-900 sm:py-20"
        >
            <Container>
                <CollapsibleSection
                    id="projects"
                    label={copy.projects.title}
                    header={
                        <div className="prose-readable">
                            <h2 className="text-3xl font-bold sm:text-4xl">
                                {copy.projects.title}
                            </h2>
                            <p className="mb-0 mt-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                                {copy.projects.subtitle}
                            </p>
                        </div>
                    }
                >
                    <div className="mt-10 space-y-6">
                        {featured.map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </div>

                    <div className="mt-10">
                        <Link
                            href="/projects"
                            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-neutral-400 bg-neutral-50 px-5 py-3 text-base font-bold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
                        >
                            {copy.projects.viewAll}
                            <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                    </div>
                </CollapsibleSection>
            </Container>
        </section>
    );
}

export default Projects;
