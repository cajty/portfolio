'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, GitFork, Github, Star } from 'lucide-react';
import type { GithubRepo } from '@/lib/github';
import { BRAND_COLORS } from '@/lib/brand';
import { useLanguage } from '../../i18n/LanguageContext';

interface GithubReposProps {
    repos: readonly GithubRepo[];
    profileUrl: string;
}

const ALL_FILTER = 'all';
const OTHER_FILTER = '__other__';

export function GithubRepos({ repos, profileUrl }: GithubReposProps) {
    const { copy } = useLanguage();
    const [activeLanguage, setActiveLanguage] = useState<string>(ALL_FILTER);

    const languageFilters = useMemo(() => {
        const counts = new Map<string, { name: string; color: string | null; count: number }>();

        for (const repo of repos) {
            if (!repo.language) {
                continue;
            }
            const existing = counts.get(repo.language.name);
            if (existing) {
                existing.count += 1;
            } else {
                counts.set(repo.language.name, { ...repo.language, count: 1 });
            }
        }

        return [...counts.values()].sort(
            (a, b) => b.count - a.count || a.name.localeCompare(b.name),
        );
    }, [repos]);

    const otherCount = useMemo(
        () => repos.filter((repo) => !repo.language).length,
        [repos],
    );

    const visibleRepos = useMemo(() => {
        if (activeLanguage === ALL_FILTER) {
            return repos;
        }
        if (activeLanguage === OTHER_FILTER) {
            return repos.filter((repo) => !repo.language);
        }
        return repos.filter((repo) => repo.language?.name === activeLanguage);
    }, [activeLanguage, repos]);

    if (repos.length === 0) {
        return (
            <div className="mt-12">
                <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-neutral-400 bg-neutral-50 px-5 py-3 text-base font-bold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
                >
                    <Github size={18} aria-hidden="true" />
                    {copy.projects.more}
                </a>
            </div>
        );
    }

    const chipClass = (active: boolean) =>
        `inline-flex min-h-11 items-center gap-2 rounded-md border px-3 py-2 text-base font-bold transition-colors ${
            active
                ? 'border-primary-700 bg-primary-700 text-white'
                : 'border-neutral-400 bg-neutral-50 text-neutral-900 hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700'
        }`;

    const countClass = (active: boolean) =>
        `rounded-md border px-2 py-0.5 text-base ${
            active
                ? 'border-white/50 text-white'
                : 'border-neutral-300 text-neutral-700 dark:border-neutral-600 dark:text-neutral-300'
        }`;

    return (
        <section
            className="mt-16 border-t border-neutral-200 pt-12 dark:border-neutral-700"
            aria-labelledby="github-repos-heading"
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="prose-readable">
                    <h2 id="github-repos-heading" className="text-3xl font-bold">
                        {copy.projects.githubTitle}
                    </h2>
                    <p className="mb-0 mt-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {copy.projects.githubSubtitle}
                    </p>
                </div>
                <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-md border border-neutral-400 bg-neutral-50 px-4 py-2.5 text-base font-bold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700 sm:self-auto"
                >
                    <Github size={18} aria-hidden="true" />
                    {copy.projects.githubProfile}
                </a>
            </div>

            <div
                className="mt-6 flex flex-wrap gap-2"
                role="group"
                aria-label={copy.projects.githubFilterLabel}
            >
                <button
                    type="button"
                    onClick={() => setActiveLanguage(ALL_FILTER)}
                    aria-pressed={activeLanguage === ALL_FILTER}
                    className={chipClass(activeLanguage === ALL_FILTER)}
                >
                    {activeLanguage === ALL_FILTER && (
                        <Check size={16} aria-hidden="true" />
                    )}
                    {copy.projects.githubAll}
                    <span className={countClass(activeLanguage === ALL_FILTER)}>
                        {repos.length}
                    </span>
                </button>

                {languageFilters.map((language) => {
                    const active = activeLanguage === language.name;
                    return (
                        <button
                            key={language.name}
                            type="button"
                            onClick={() => setActiveLanguage(language.name)}
                            aria-pressed={active}
                            className={chipClass(active)}
                        >
                            <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: language.color ?? BRAND_COLORS.neutral500 }}
                                aria-hidden="true"
                            />
                            {language.name}
                            {active && <Check size={16} aria-hidden="true" />}
                            <span className={countClass(active)}>{language.count}</span>
                        </button>
                    );
                })}

                {otherCount > 0 && (
                    <button
                        type="button"
                        onClick={() => setActiveLanguage(OTHER_FILTER)}
                        aria-pressed={activeLanguage === OTHER_FILTER}
                        className={chipClass(activeLanguage === OTHER_FILTER)}
                    >
                        {activeLanguage === OTHER_FILTER && (
                            <Check size={16} aria-hidden="true" />
                        )}
                        {copy.projects.githubOtherLanguage}
                        <span className={countClass(activeLanguage === OTHER_FILTER)}>
                            {otherCount}
                        </span>
                    </button>
                )}
            </div>

            <ul className="mt-8 space-y-3">
                {visibleRepos.map((repo) => (
                    <li key={repo.name}>
                        <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex h-full flex-col rounded-lg border border-neutral-200 bg-neutral-50 p-4 transition-colors hover:border-primary-600 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:border-primary-400 sm:p-5"
                        >
                            <span className="flex items-start justify-between gap-3">
                                <span className="flex min-w-0 items-center gap-2">
                                    <Github
                                        size={18}
                                        className="shrink-0 text-neutral-600 dark:text-neutral-300"
                                        aria-hidden="true"
                                    />
                                    <span className="break-words text-lg font-bold text-neutral-900 dark:text-neutral-100">
                                        {repo.name}
                                    </span>
                                </span>
                                <ArrowUpRight
                                    size={18}
                                    className="shrink-0 text-neutral-500 dark:text-neutral-300"
                                    aria-hidden="true"
                                />
                            </span>

                            <span className="mt-2 block max-w-prose text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                                {repo.description ?? copy.projects.githubNoDescription}
                            </span>

                            <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-neutral-600 dark:text-neutral-300">
                                {repo.language && (
                                    <span className="inline-flex items-center gap-1.5">
                                        <span
                                            className="h-2.5 w-2.5 rounded-full"
                                            style={{
                                                backgroundColor:
                                                    repo.language.color ??
                                                    BRAND_COLORS.neutral500,
                                            }}
                                            aria-hidden="true"
                                        />
                                        {repo.language.name}
                                    </span>
                                )}
                                {repo.fork && (
                                    <span className="inline-flex items-center gap-1.5">
                                        <GitFork size={16} aria-hidden="true" />
                                        {copy.projects.githubFork}
                                    </span>
                                )}
                                {repo.stars !== null && repo.stars > 0 && (
                                    <span className="inline-flex items-center gap-1.5">
                                        <Star size={16} aria-hidden="true" />
                                        {repo.stars}
                                        <span className="sr-only">
                                            {' '}
                                            {copy.projects.githubStars}
                                        </span>
                                    </span>
                                )}
                                <span className="sr-only">
                                    ({copy.projects.opensInNewTab})
                                </span>
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default GithubRepos;
