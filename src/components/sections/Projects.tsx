'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { ProjectCard } from '../projects/ProjectCard';
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '../../i18n/LanguageContext';

export function Projects() {
    const { copy } = useLanguage();
    const featured = PROJECTS.slice(0, 2);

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
                    {featured.map((project, index) => (
                        <ProjectCard key={project.slug} project={project} index={index} />
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-700 transition-all hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:border-blue-400 dark:hover:text-blue-300"
                    >
                        {copy.projects.viewAll}
                        <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </div>
            </Container>
        </section>
    );
}

export default Projects;
