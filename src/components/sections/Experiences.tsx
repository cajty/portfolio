'use client';

import React from 'react';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { PlainText } from '../ui/PlainText';
import { useLanguage } from '../../i18n/LanguageContext';
import type { Copy } from '../../i18n/translations';

type Experience = Copy['experience']['items'][number];

const TimelineItem: React.FC<{ item: Experience; labels: Copy['experience']; newTab: string }> = ({
    item,
    labels,
    newTab,
}) => {
    return (
        <li>
            <article className="rounded-lg border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-700 dark:bg-neutral-800 sm:p-6">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex h-12 w-24 shrink-0 items-center justify-center rounded-md border border-neutral-200 bg-neutral-100 p-2 dark:border-neutral-600 dark:bg-neutral-700">
                        <img
                            src={item.logo}
                            alt={`${item.company} logo`}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                        />
                    </div>
                    <div className="min-w-0">
                        <p className="mb-0 text-lg font-bold">
                            <a
                                href={item.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center gap-2 rounded-md text-primary-700 underline underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
                            >
                                {item.company}
                                <ExternalLink size={16} aria-hidden="true" />
                                <span className="sr-only"> ({newTab})</span>
                            </a>
                        </p>
                        <p className="mb-0 mt-1 flex flex-wrap gap-x-4 gap-y-1 text-base text-neutral-600 dark:text-neutral-300">
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin size={16} aria-hidden="true" />
                                {item.location}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar size={16} aria-hidden="true" />
                                {item.period}
                            </span>
                        </p>
                    </div>
                </div>

                <h4 className="mt-4 text-xl font-bold text-neutral-900 dark:text-neutral-100">
                    {item.position}
                </h4>
                <p className="mt-2 max-w-prose text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {item.description}
                </p>

                <div className="mt-5">
                    <p className="mb-0 text-lg font-bold text-neutral-900 dark:text-neutral-100">
                        {labels.keyContributions}
                    </p>
                    <ul className="mt-2 max-w-prose list-disc space-y-2 pl-5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {item.tasks.map((task, index) => (
                            <li key={index}>
                                <PlainText text={task} />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-5">
                    <p className="mb-0 text-lg font-bold text-neutral-900 dark:text-neutral-100">
                        {labels.technologiesUsed}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                            <li
                                key={tech}
                                className="rounded-md border border-neutral-300 bg-neutral-100 px-3 py-1 text-base text-neutral-800 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-100"
                            >
                                {tech}
                            </li>
                        ))}
                    </ul>
                </div>
            </article>
        </li>
    );
};

export const Experiences: React.FC = () => {
    const { copy } = useLanguage();

    return (
        <div className="mt-12">
            <h3 className="text-2xl font-bold">{copy.career.experiences}</h3>
            <ol className="mt-6 space-y-6">
                {copy.experience.items.map((item) => (
                    <TimelineItem
                        key={item.position}
                        item={item}
                        labels={copy.experience}
                        newTab={copy.projects.opensInNewTab}
                    />
                ))}
            </ol>
        </div>
    );
};

export default Experiences;
