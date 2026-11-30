'use client';

import { Container } from '../layout/Container';
import { GithubRepos } from './GithubRepos';
import { ProjectCard } from './ProjectCard';
import { PROJECTS } from '@/data/projects';
import type { GithubRepo } from '@/lib/github';
import { useLanguage } from '../../i18n/LanguageContext';

interface ProjectsIndexProps {
    repos: readonly GithubRepo[];
    githubProfileUrl: string;
}

export function ProjectsIndex({ repos, githubProfileUrl }: ProjectsIndexProps) {
    const { copy } = useLanguage();

    return (
        <div className="py-12 sm:py-16">
            <Container>
                <div className="prose-readable">
                    <h1 className="text-4xl font-bold">{copy.projects.pageTitle}</h1>
                    <p className="mb-0 mt-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {copy.projects.pageSubtitle}
                    </p>
                </div>

                <section className="mt-10" aria-labelledby="case-studies-heading">
                    <h2 id="case-studies-heading" className="text-2xl font-bold">
                        {copy.projects.caseStudiesTitle}
                    </h2>
                    <div className="mt-5 space-y-6">
                        {PROJECTS.map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </div>
                </section>

                <GithubRepos repos={repos} profileUrl={githubProfileUrl} />
            </Container>
        </div>
    );
}
