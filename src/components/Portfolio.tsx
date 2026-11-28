'use client';

import { lazy, Suspense } from 'react';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { Hero } from './sections/Hero';
import { useLanguage } from '../i18n/LanguageContext';

const ProofStrip = lazy(() => import('./sections/ProofStrip'));
const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Projects = lazy(() => import('./sections/Projects'));
const CareerSection = lazy(() => import('./sections/CareerSection'));
const Contact = lazy(() => import('./sections/Contact'));

export function Portfolio() {
    const { copy } = useLanguage();

    return (
        <div id="top" className="min-h-screen bg-neutral-100 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
            <a href="#main" className="skip-link">
                {copy.a11y.skipToContent}
            </a>
            <Navbar />
            <main id="main" className="pt-16">
                <Hero />
                <Suspense fallback={<div className="min-h-[30vh]" aria-hidden="true" />}>
                    <ProofStrip />
                    <About />
                    <Skills />
                    <Projects />
                    <CareerSection />
                    <Contact />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}

export default Portfolio;
