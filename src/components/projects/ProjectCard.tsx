'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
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
import { useLanguage } from '../../i18n/LanguageContext';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCardProps {
    project: Project;
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    const { language, copy } = useLanguage();
    const content = project.copy[language];

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5, ease: 'easeOut' }}
            viewport={{ once: true, margin: '-100px' }}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-neutral-700/70 dark:bg-neutral-800/80"
        >
            <div
                className={`relative min-h-[160px] overflow-hidden p-5 text-white sm:min-h-[190px] sm:p-6 ${
                    project.image
                        ? 'bg-neutral-950'
                        : 'bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400'
                }`}
            >
                {project.image ? (
                    <>
                        <Image
                            src={project.image}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover object-top opacity-60"
                        />
                        <div
                            className="absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/75 to-neutral-950/25"
                            aria-hidden="true"
                        />
                    </>
                ) : (
                    <>
                        <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
                        <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-black/10 blur-2xl" aria-hidden="true" />
                    </>
                )}

                <div className="relative z-10 max-w-[65%]">
                    <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-white/90">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                            <Calendar size={13} aria-hidden="true" />
                            {project.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                            <Sparkles size={13} aria-hidden="true" />
                            {content.role}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold sm:text-2xl">{project.name}</h3>
                    <p className="mt-1 text-sm text-white/90">{content.tagline}</p>
                </div>

                {!project.image && project.visual && (
                    <div className="pointer-events-none absolute bottom-2 right-4 hidden opacity-70 sm:block" aria-hidden="true">
                        <ProjectArtwork visual={project.visual} />
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5 sm:gap-5 sm:p-6">
                <div className="space-y-2">
                    <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                        {content.context}
                    </p>
                    {content.award && (
                        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                            <Trophy size={14} aria-hidden="true" />
                            {content.award}
                        </span>
                    )}
                </div>

                <ul className="space-y-3">
                    {content.highlights.map((highlight) => (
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
                    <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                        {copy.projects.readCaseStudy}
                        <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    {project.githubUrl && (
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
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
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
                            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                            <Play size={16} aria-hidden="true" />
                            {copy.projects.watchDemo}
                            <ExternalLink size={14} aria-hidden="true" />
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
}
