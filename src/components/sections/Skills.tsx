'use client';

import { useState } from 'react';
import { Container } from '../layout/Container';
import { motion } from 'framer-motion';
import { Filter, Star } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { Copy } from '../../i18n/translations';

const SpringIcon = '/images_skills/springio-icon.svg';
const ReactIcon = '/images_skills/reactjs-icon.svg';
const DockerIcon = '/images_skills/docker-icon.svg';
const ElectronIcon = '/images_skills/electronjs-icon.svg';
const FastAPIIcon = '/images_skills/fastapi-icon.svg';
const PostmanIcon = '/images_skills/getpostman-icon.svg';
const GitIcon = '/images_skills/git-scm-icon.svg';
const JavaIcon = '/images_skills/java-icon.svg';
const JavaScriptIcon = '/images_skills/javascript-icon.svg';
const LangchainIcon = '/images_skills/langchain.svg';
const MySQLIcon = '/images_skills/mysql-icon.svg';
const OllamaIcon = '/images_skills/ollama.svg';
const PostgreSQLIcon = '/images_skills/postgresql-icon.svg';
const PythonIcon = '/images_skills/python-icon.svg';
const TailwindCSSIcon = '/images_skills/tailwindcss-icon.svg';
const SpringCloudIcon = '/images_skills/spring-cloud-icon.svg';
const NextJSIcon = '/images_skills/nextjs-icon.svg';
const TypeScriptIcon = '/images_skills/typescript-icon.svg';
const StreamlitIcon = '/images_skills/streamlit-icon.svg';
const LangGraphIcon = '/images_skills/langgraph-icon.svg';
const ScikitLearnIcon = '/images_skills/scikitlearn-icon.svg';
const LlamaCppIcon = '/images_skills/llamacpp-icon.svg';
const MongoDBIcon = '/images_skills/mongodb-icon.svg';
const SupabaseIcon = '/images_skills/supabase-icon.svg';
const RedisIcon = '/images_skills/redis-icon.svg';
const AwsIcon = '/images_skills/aws-icon.svg';
const GitHubActionsIcon = '/images_skills/github-actions-icon.svg';
const LinuxIcon = '/images_skills/linux-icon.svg';
const BashIcon = '/images_skills/bash-icon.svg';
const JUnitIcon = '/images_skills/junit-icon.svg';
const MockitoIcon = '/images_skills/mockito-icon.svg';
const JwtIcon = '/images_skills/jwt-icon.svg';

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
    { name: 'React.js', category: 'frontend', icon: ReactIcon, featured: true },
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
    { name: 'AWS (SES)', category: 'devops', icon: AwsIcon },
    { name: 'Docker', category: 'devops', icon: DockerIcon },
    { name: 'GitHub Actions', category: 'devops', icon: GitHubActionsIcon },
    { name: 'Git', category: 'devops', icon: GitIcon },
    { name: 'Linux', category: 'devops', icon: LinuxIcon },
    { name: 'Bash', category: 'devops', icon: BashIcon },
    { name: 'Postman', category: 'devops', icon: PostmanIcon },

    // Testing & Security
    { name: 'JUnit', category: 'testing', icon: JUnitIcon },
    { name: 'Mockito', category: 'testing', icon: MockitoIcon },
    { name: 'OAuth2 / JWT', category: 'testing', icon: JwtIcon },
];

const categories = [...new Set(skills.map(skill => skill.category))];

function SkillIcon({ name, icon, iconClassName, short, featured, index }: {
    name: string;
    icon?: string;
    iconClassName?: string;
    short?: string;
    featured?: boolean;
    index: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: "easeOut"
            }}
            whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 }
            }}
            className={`flex flex-col items-center gap-2 p-3 sm:gap-3 sm:p-6 rounded-xl transition-all shadow-sm hover:shadow-md
                ${featured
                ? 'bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 ring-2 ring-blue-500/20'
                : 'bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800'}`}
        >
            <motion.div
                className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center relative"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
            >
                {icon ? (
                    <img
                        src={icon}
                        alt=""
                        className={`w-9 h-9 sm:w-12 sm:h-12 object-contain ${iconClassName ?? ''}`}
                    />
                ) : (
                    <span className="flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xs font-bold text-blue-600 sm:text-sm dark:text-blue-300">
                        {short || name.slice(0, 2)}
                    </span>
                )}
                {featured && (
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500 absolute top-0 right-0" aria-hidden="true" />
                )}
            </motion.div>
            <span className="text-[11px] sm:text-sm font-medium text-center leading-tight text-gray-700 dark:text-gray-300">{name}</span>
        </motion.div>
    );
}

export function Skills() {
    const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const { copy } = useLanguage();

    const filteredSkills = selectedCategory
        ? skills.filter(skill => skill.category === selectedCategory)
        : skills;

    return (
        <section id="skills" className="section py-16 sm:py-24 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-800">
            <Container>
                <motion.div
                    className="max-w-6xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-6">
                        <motion.h2
                            className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100"
                            initial={{ x: -20 }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            {copy.skills.title}
                            <span className="block text-base sm:text-lg font-normal text-gray-600 dark:text-gray-400 mt-2">
                                {copy.skills.subtitle}
                            </span>
                        </motion.h2>

                        <div className="relative">
                            <motion.button
                                onClick={() => setIsFilterOpen(!isFilterOpen)}
                                aria-expanded={isFilterOpen}
                                aria-haspopup="listbox"
                                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Filter className="w-4 h-4" aria-hidden="true" />
                                <span>{selectedCategory ? copy.skills.categories[selectedCategory] : copy.skills.all}</span>
                            </motion.button>

                            {isFilterOpen && (
                                <motion.div
                                    className="absolute right-0 mt-2 py-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-10"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    role="listbox"
                                >
                                    <button
                                        onClick={() => {
                                            setSelectedCategory(null);
                                            setIsFilterOpen(false);
                                        }}
                                        role="option"
                                        aria-selected={selectedCategory === null}
                                        className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        {copy.skills.all}
                                    </button>
                                    {categories.map(category => (
                                        <button
                                            key={category}
                                            onClick={() => {
                                                setSelectedCategory(category);
                                                setIsFilterOpen(false);
                                            }}
                                            role="option"
                                            aria-selected={selectedCategory === category}
                                            className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
                                        >
                                            {copy.skills.categories[category]}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    </div>

                    <motion.div
                        className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-6"
                        layout
                    >
                        {filteredSkills.map((skill, index) => (
                            <SkillIcon
                                key={skill.name}
                                {...skill}
                                index={index}
                            />
                        ))}
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
}

export default Skills;
