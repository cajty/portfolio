'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Container } from '../layout/Container';
import { CollapsibleSection } from './CollapsibleSection';
import { useLanguage } from '../../i18n/LanguageContext';
import type { Copy } from '../../i18n/translations';

const SpringIcon = '/skills/spring-boot.svg';
const ReactIcon = '/skills/react.svg';
const DockerIcon = '/skills/docker.svg';
const ElectronIcon = '/skills/electron.svg';
const FastAPIIcon = '/skills/fastapi.svg';
const PostmanIcon = '/skills/postman.svg';
const GitIcon = '/skills/git.svg';
const JavaIcon = '/skills/java.svg';
const JavaScriptIcon = '/skills/javascript.svg';
const LangchainIcon = '/skills/langchain.svg';
const MySQLIcon = '/skills/mysql.svg';
const OllamaIcon = '/skills/ollama.svg';
const PostgreSQLIcon = '/skills/postgresql.svg';
const PythonIcon = '/skills/python.svg';
const TailwindCSSIcon = '/skills/tailwindcss.svg';
const SpringCloudIcon = '/skills/spring-cloud.svg';
const NextJSIcon = '/skills/nextjs.svg';
const TypeScriptIcon = '/skills/typescript.svg';
const StreamlitIcon = '/skills/streamlit.svg';
const LangGraphIcon = '/skills/langgraph.svg';
const ScikitLearnIcon = '/skills/scikit-learn.svg';
const LlamaCppIcon = '/skills/llama-cpp.svg';
const MongoDBIcon = '/skills/mongodb.svg';
const SupabaseIcon = '/skills/supabase.svg';
const RedisIcon = '/skills/redis.svg';
const AwsIcon = '/skills/aws.svg';
const GitHubActionsIcon = '/skills/github-actions.svg';
const LinuxIcon = '/skills/linux.svg';
const BashIcon = '/skills/bash.svg';
const JUnitIcon = '/skills/junit.svg';
const MockitoIcon = '/skills/mockito.svg';
const JwtIcon = '/skills/jwt.svg';

type CategoryKey = keyof Copy['skills']['categories'];

interface Skill {
    name: string;
    category: CategoryKey;
    icon?: string;
    iconClassName?: string;
    short?: string;
    featured?: boolean;
}

const skills: Skill[] = [
    // Backend
    { name: 'Python', category: 'backend', icon: PythonIcon, featured: true },
    { name: 'FastAPI', category: 'backend', icon: FastAPIIcon, featured: true },
    { name: 'Java', category: 'backend', icon: JavaIcon },
    { name: 'Spring Boot', category: 'backend', icon: SpringIcon, featured: true },
    { name: 'Spring Cloud', category: 'backend', icon: SpringCloudIcon },

    // Frontend
    { name: 'React', category: 'frontend', icon: ReactIcon, featured: true },
    { name: 'Next.js', category: 'frontend', icon: NextJSIcon, iconClassName: 'dark:invert' },
    { name: 'TypeScript', category: 'frontend', icon: TypeScriptIcon },
    { name: 'JavaScript', category: 'frontend', icon: JavaScriptIcon },
    { name: 'Tailwind CSS', category: 'frontend', icon: TailwindCSSIcon },
    { name: 'Streamlit', category: 'frontend', icon: StreamlitIcon },
    { name: 'Electron', category: 'frontend', icon: ElectronIcon, iconClassName: 'dark:invert' },

    // AI & Machine Learning
    { name: 'LangChain', category: 'ai', icon: LangchainIcon, featured: true },
    { name: 'LangGraph', category: 'ai', icon: LangGraphIcon },
    { name: 'scikit-learn', category: 'ai', icon: ScikitLearnIcon },
    { name: 'llama.cpp', category: 'ai', icon: LlamaCppIcon },
    { name: 'Ollama', category: 'ai', icon: OllamaIcon, iconClassName: 'dark:invert' },

    // Databases
    { name: 'PostgreSQL', category: 'databases', icon: PostgreSQLIcon, featured: true },
    { name: 'MySQL', category: 'databases', icon: MySQLIcon },
    { name: 'MongoDB', category: 'databases', icon: MongoDBIcon },
    { name: 'Supabase', category: 'databases', icon: SupabaseIcon },
    { name: 'Redis', category: 'databases', icon: RedisIcon },

    // Cloud & DevOps
    { name: 'Amazon Web Services (AWS)', category: 'devops', icon: AwsIcon },
    { name: 'Docker', category: 'devops', icon: DockerIcon },
    { name: 'GitHub Actions', category: 'devops', icon: GitHubActionsIcon },
    { name: 'Git', category: 'devops', icon: GitIcon },
    { name: 'Linux', category: 'devops', icon: LinuxIcon },
    { name: 'Bash', category: 'devops', icon: BashIcon },
    { name: 'Postman', category: 'devops', icon: PostmanIcon },

    // Testing & Security
    { name: 'JUnit', category: 'testing', icon: JUnitIcon },
    { name: 'Mockito', category: 'testing', icon: MockitoIcon },
    { name: 'OAuth 2.0 and JSON Web Tokens (JWT)', category: 'testing', icon: JwtIcon },
];

const categories = [...new Set(skills.map((skill) => skill.category))];

const filterButton = (active: boolean) =>
    `inline-flex min-h-11 items-center gap-2 rounded-md border px-3 py-2 text-base font-bold transition-colors ${
        active
            ? 'border-primary-700 bg-primary-700 text-white'
            : 'border-neutral-400 bg-neutral-50 text-neutral-900 hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700'
    }`;

export function Skills() {
    const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);
    const { copy } = useLanguage();

    const shownCategories = selectedCategory ? [selectedCategory] : categories;

    return (
        <section
            id="skills"
            className="border-b border-neutral-200 bg-neutral-100 py-16 dark:border-neutral-700 dark:bg-neutral-900 sm:py-20"
        >
            <Container>
                <CollapsibleSection
                    id="skills"
                    label={copy.skills.title}
                    header={
                        <div className="prose-readable">
                            <h2 className="text-3xl font-bold sm:text-4xl">
                                {copy.skills.title}
                            </h2>
                            <p className="mb-0 mt-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                                {copy.skills.subtitle}
                            </p>
                        </div>
                    }
                >
                    <fieldset className="mt-8">
                        <legend className="text-lg font-bold">{copy.skills.filterLabel}</legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                            <button
                                type="button"
                                aria-pressed={selectedCategory === null}
                                onClick={() => setSelectedCategory(null)}
                                className={filterButton(selectedCategory === null)}
                            >
                                {selectedCategory === null && (
                                    <Check size={16} aria-hidden="true" />
                                )}
                                {copy.skills.all}
                            </button>
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    aria-pressed={selectedCategory === category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={filterButton(selectedCategory === category)}
                                >
                                    {selectedCategory === category && (
                                        <Check size={16} aria-hidden="true" />
                                    )}
                                    {copy.skills.categories[category]}
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    <div className="mt-4">
                        {shownCategories.map((category) => {
                            const categorySkills = skills.filter(
                                (skill) => skill.category === category
                            );

                            return (
                                <section
                                    key={category}
                                    aria-labelledby={`skills-${category}`}
                                    className="mt-10"
                                >
                                    <h3
                                        id={`skills-${category}`}
                                        className="text-2xl font-bold"
                                    >
                                        {copy.skills.categories[category]}
                                    </h3>
                                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                        {categorySkills.map((skill) => (
                                            <li
                                                key={skill.name}
                                                className="flex flex-wrap items-center gap-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-800"
                                            >
                                                <span
                                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-neutral-200 bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-700"
                                                    aria-hidden="true"
                                                >
                                                    {skill.icon ? (
                                                        <img
                                                            src={skill.icon}
                                                            alt=""
                                                            loading="lazy"
                                                            className={`h-6 w-6 object-contain ${skill.iconClassName ?? ''}`}
                                                        />
                                                    ) : (
                                                        <span className="text-base font-bold text-primary-700 dark:text-primary-300">
                                                            {skill.short || skill.name.slice(0, 2)}
                                                        </span>
                                                    )}
                                                </span>
                                                <span className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                                                    {skill.name}
                                                </span>
                                                {skill.featured && (
                                                    <span className="ml-auto rounded-md border border-primary-700 px-2 py-1 text-base font-bold text-primary-800 dark:border-primary-300 dark:text-primary-200">
                                                        {copy.skills.coreSkill}
                                                    </span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            );
                        })}
                    </div>
                </CollapsibleSection>
            </Container>
        </section>
    );
}

export default Skills;
