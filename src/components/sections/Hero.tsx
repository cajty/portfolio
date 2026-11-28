'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { BookOpen, Code, Database, Globe, Brain, Github, Linkedin, Mail, Download } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAudience } from '../audience/AudienceProvider';

const CV_URL = '/ayoub_belyamane_cv.pdf';

// Deterministic pseudo-random values keep the server and client renders identical.
function mulberry32(seed: number) {
    return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const particles = (() => {
    const random = mulberry32(20240513);
    return Array.from({ length: 20 }, () => ({
        width: random() * 300 + 50,
        height: random() * 300 + 50,
        left: random() * 100,
        top: random() * 100,
        y: random() * 100 - 50,
        scale: random() + 0.5,
        duration: random() * 5 + 5,
    }));
})();

export function Hero() {
    const { copy } = useLanguage();
    const { view } = useAudience();
    const expertiseIcons = [Globe, Code, Brain, Database];
    const subtitle =
        view === 'both' ? copy.hero.subtitle : copy.audience.hero.subtitles[view];

    const socialLinks = [
        { icon: Github, url: 'https://github.com/cajty', label: 'GitHub' },
        { icon: Linkedin, url: 'https://www.linkedin.com/in/belyamaneayoub', label: 'LinkedIn' },
        { icon: Mail, url: 'mailto:Belyamaneayoub1@gmail.com', label: 'Email' }
    ];

    return (
        <section className="relative min-h-screen flex items-center bg-gradient-to-br
         from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
            {/* Dynamic Background Pattern */}
            <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                <div className="relative h-full">
                    {particles.map((particle, i) => (
                        <motion.div
                            key={i}
                            className="absolute rounded-full bg-blue-500/5"
                            style={{
                                width: particle.width,
                                height: particle.height,
                                left: `${particle.left}%`,
                                top: `${particle.top}%`,
                            }}
                            animate={{
                                y: [0, particle.y],
                                scale: [1, particle.scale],
                            }}
                            transition={{
                                duration: particle.duration,
                                repeat: Infinity,
                                repeatType: "reverse",
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="relative container mx-auto px-6 py-12 sm:py-16 md:py-16">
                <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
                    {/* Text Content Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        {/* Trust Indicators */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-wrap items-center gap-3 mb-6"
                        >
                            <span className="px-4 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-sm font-medium">
                                {copy.hero.openToWork}
                            </span>
                        </motion.div>

                        {/* Main Headline */}
                        <div className="mb-6">
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-blue-600 dark:text-blue-400 text-lg font-medium mb-2"
                            >
                                {copy.hero.greeting}
                            </motion.p>
                            <motion.h1
                                className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold mb-4 leading-tight"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                {copy.hero.titleLead}
                                <span className="text-blue-500"> {copy.hero.titleAccent}</span>
                            </motion.h1>
                            <motion.p
                                className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                {subtitle}
                            </motion.p>
                        </div>

                        {/* Expertise Areas */}
                        <motion.div
                            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            {copy.hero.expertise.map((item, index) => {
                                const Icon = expertiseIcons[index] || Code;
                                return (
                                    <div key={item.label} className="text-center p-3 sm:p-4 rounded-lg bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 transition-colors group">
                                        <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-blue-500 mb-2 mx-auto group-hover:scale-110 transition-transform" aria-hidden="true" />
                                        <h3 className="font-medium mb-1 text-sm sm:text-base">{item.label}</h3>
                                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{item.subtext}</p>
                                    </div>
                                );
                            })}
                        </motion.div>

                        {/* Calls to Action */}
                        <motion.div
                            className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.55 }}
                        >
                            {view === 'engineer' ? (
                                <>
                                    <a
                                        href="#projects"
                                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                                    >
                                        <BookOpen size={16} aria-hidden="true" />
                                        {copy.audience.hero.viewCaseStudies}
                                    </a>
                                    <a
                                        href="https://github.com/cajty"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/70 px-5 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
                                    >
                                        <Github size={16} aria-hidden="true" />
                                        {copy.projects.viewGithub}
                                    </a>
                                </>
                            ) : (
                                <>
                                    <a
                                        href={CV_URL}
                                        download
                                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                                    >
                                        <Download size={16} aria-hidden="true" />
                                        {copy.contact.cvCta}
                                    </a>
                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/70 px-5 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
                                    >
                                        {copy.nav.contact}
                                    </a>
                                </>
                            )}
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            className="flex gap-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-blue-100
                                     dark:hover:bg-blue-900 transition-colors group"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-500 transition-colors" aria-hidden="true" />
                                </a>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Enhanced Photo Frame */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="relative group"
                    >
                        <div className="relative w-64 h-80 sm:w-80 sm:h-96 rounded-lg overflow-hidden transform transition duration-500 group-hover:scale-105">
                            {/* Frame Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-lg" />

                            {/* Decorative Pattern */}
                            <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-blue-500/20 to-transparent" />

                            {/* Image Container */}
                            <div className="relative h-full p-2 sm:p-3">
                                <div className="relative h-full rounded-lg overflow-hidden">
                                    <Image
                                        src="/photo.webp"
                                        alt={copy.hero.photoAlt}
                                        width={900}
                                        height={1350}
                                        priority
                                        sizes="(max-width: 640px) 256px, 320px"
                                        className="w-full h-full object-cover object-center"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30
                                     to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                            </div>

                            {/* Corner Accents */}
                            {[
                                'top-0 left-0 border-t-4 border-l-4',
                                'top-0 right-0 border-t-4 border-r-4',
                                'bottom-0 left-0 border-b-4 border-l-4',
                                'bottom-0 right-0 border-b-4 border-r-4'
                            ].map((position, index) => (
                                <div key={index} className={`absolute w-8 h-8 sm:w-12 sm:h-12 ${position} border-blue-500 rounded-lg`} aria-hidden="true" />
                            ))}
                        </div>

                        {/* Ambient Glow */}
                        <div className="absolute -inset-4 bg-blue-500/5 rounded-2xl -z-10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
