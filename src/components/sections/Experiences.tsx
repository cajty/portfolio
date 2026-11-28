'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { Container } from '../layout/Container';
import { useLanguage } from '../../i18n/LanguageContext';
import type { Copy } from '../../i18n/translations';

type Experience = Copy['experience']['items'][number];

const TimelineItem: React.FC<{ item: Experience; labels: Copy['experience'] }> = ({ item, labels }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative pl-6 sm:pl-8 pb-10 sm:pb-12 border-l border-neutral-300 dark:border-neutral-700 last:border-0"
        >
            <div className="absolute left-0 top-0 w-3 h-3 -translate-x-1.5 rounded-full bg-blue-500 dark:bg-blue-400" aria-hidden="true" />
            <div className="space-y-4 sm:space-y-6">
                {/* Header Section */}
                <div className="space-y-2">
                    <div className="mb-3 flex items-center gap-3">
                        <div className="flex h-12 w-24 shrink-0 items-center justify-center rounded-lg bg-white p-2 shadow-sm ring-1 ring-neutral-200 dark:ring-neutral-700">
                            <img
                                src={item.logo}
                                alt={`${item.company} logo`}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                        <div className="min-w-0">
                            <a
                                href={item.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-1.5 font-semibold text-neutral-900 transition-colors hover:text-blue-600 dark:text-neutral-100 dark:hover:text-blue-400"
                            >
                                {item.company}
                                <ExternalLink size={14} aria-hidden="true" className="text-neutral-400 transition-colors group-hover:text-blue-500" />
                            </a>
                            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400 sm:text-sm">
                                <span className="inline-flex items-center gap-1">
                                    <MapPin size={13} aria-hidden="true" />
                                    {item.location}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <Calendar size={13} aria-hidden="true" />
                                    {item.period}
                                </span>
                            </div>
                        </div>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                        {item.position}
                    </h3>
                </div>

                {/* Project Description */}
                <div className="bg-blue-50 dark:bg-blue-900/30 p-3 sm:p-4 rounded-lg border border-blue-100 dark:border-blue-800">
                    <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                        {item.description}
                    </p>
                </div>

                {/* Tasks Section */}
                <div className="space-y-2 sm:space-y-3">
                    <h4 className="font-semibold text-base sm:text-lg text-neutral-900 dark:text-neutral-100">
                        {labels.keyContributions}
                    </h4>
                    <ul className="space-y-2">
                        {item.tasks.map((task, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                                <span className="text-blue-500" aria-hidden="true">▸</span>
                                <span>{task}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Technologies Section */}
                <div className="space-y-2 sm:space-y-3">
                    <h4 className="font-semibold text-base sm:text-lg text-neutral-900 dark:text-neutral-100">
                        {labels.technologiesUsed}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech, index) => (
                            <span
                                key={index}
                                className="px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full shadow-sm border border-neutral-200 dark:border-neutral-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export const Experiences: React.FC = () => {
    const { copy } = useLanguage();

    return (
        <section id="experiences">
            <Container>
                <div className="max-w-3xl">
                    {copy.experience.items.map((item) => (
                        <TimelineItem key={item.position} item={item} labels={copy.experience} />
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Experiences;
