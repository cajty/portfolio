'use client';

import {
    Bot,
    Brain,
    Briefcase,
    Cloud,
    Code,
    Database,
    Globe,
    GraduationCap,
    MapPin,
    Trophy,
    Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Container } from '../layout/Container';
import { CollapsibleSection } from './CollapsibleSection';
import { PlainText } from '../ui/PlainText';
import { useLanguage } from '../../i18n/LanguageContext';

const cardIcons: LucideIcon[] = [Code, Brain, Database, Cloud, Globe, Users];

const factIcons: Record<string, LucideIcon> = {
    location: MapPin,
    work: Briefcase,
    award: Trophy,
    education: GraduationCap,
    ai: Bot,
    languages: Globe,
};

export function About() {
    const { copy } = useLanguage();

    return (
        <section
            id="about"
            className="border-b border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-700 dark:bg-neutral-800 sm:py-20"
        >
            <Container>
                <CollapsibleSection
                    id="about"
                    label={copy.about.title}
                    header={
                        <div className="prose-readable">
                            <h2 className="text-3xl font-bold sm:text-4xl">
                                {copy.about.title}
                            </h2>
                        </div>
                    }
                >
                    <div className="prose-readable mt-6 space-y-6 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {copy.about.paragraphs.map((paragraph, index) => (
                            <p
                                key={index}
                                className={
                                    index === copy.about.paragraphs.length - 1 ? 'mb-0' : ''
                                }
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <div className="mt-12 max-w-prose">
                        <h3 className="text-2xl font-bold">{copy.about.quickFactsTitle}</h3>
                        <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-700 dark:border-neutral-700">
                            {copy.about.facts.map((fact, index) => {
                                const FactIcon = factIcons[fact.icon] ?? Globe;

                                return (
                                    <li key={index} className="flex items-start gap-3 py-3">
                                        <FactIcon
                                            className="mt-0.5 h-5 w-5 shrink-0 text-primary-700 dark:text-primary-300"
                                            aria-hidden="true"
                                        />
                                        <span className="text-base text-neutral-700 dark:text-neutral-300">
                                            <PlainText text={fact.text} />
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="mt-12 max-w-prose">
                        <h3 className="text-2xl font-bold">{copy.about.focusTitle}</h3>
                        <dl className="mt-5 space-y-6">
                            {copy.about.cards.map((card, index) => {
                                const Icon = cardIcons[index] || Code;

                                return (
                                    <div
                                        key={card.title}
                                        className="border-l-2 border-primary-700 pl-4 dark:border-primary-300"
                                    >
                                        <dt className="flex items-center gap-2 text-xl font-bold">
                                            <Icon
                                                className="h-5 w-5 shrink-0 text-primary-700 dark:text-primary-300"
                                                aria-hidden="true"
                                            />
                                            {card.title}
                                        </dt>
                                        <dd className="mt-1 text-base text-neutral-700 dark:text-neutral-300">
                                            {card.description}
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
                    </div>
                </CollapsibleSection>
            </Container>
        </section>
    );
}

export default About;
