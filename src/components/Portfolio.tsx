'use client';

import { lazy, Suspense } from 'react';
import type { ComponentType } from 'react';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { Hero } from './sections/Hero';
import { useLanguage } from '../i18n/LanguageContext';
import { SECTION_ORDER, type AudienceView, type SectionId } from '../lib/audience';
import { AudienceProvider, useAudience } from './audience/AudienceProvider';
import { AudienceDialog } from './audience/AudienceDialog';

const ProofStrip = lazy(() => import('./sections/ProofStrip'));
const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Projects = lazy(() => import('./sections/Projects'));
const CareerSection = lazy(() => import('./sections/CareerSection'));
const Contact = lazy(() => import('./sections/Contact'));

const SECTION_COMPONENTS: Record<SectionId, ComponentType> = {
    proof: ProofStrip,
    about: About,
    skills: Skills,
    projects: Projects,
    experience: CareerSection,
    contact: Contact,
};

interface PortfolioProps {
    initialView: AudienceView;
    initialPrompt: boolean;
}

export function Portfolio({ initialView, initialPrompt }: PortfolioProps) {
    return (
        <AudienceProvider initialView={initialView} initialPrompt={initialPrompt}>
            <PortfolioContent />
            <AudienceDialog />
        </AudienceProvider>
    );
}

function PortfolioContent() {
    const { copy } = useLanguage();
    const { view } = useAudience();

    return (
        <div
            id="top"
            data-view={view}
            className="min-h-screen bg-neutral-100 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
        >
            <a href="#main" className="skip-link">
                {copy.a11y.skipToContent}
            </a>
            <Navbar />
            <main id="main" tabIndex={-1} className="pt-16 focus:outline-none">
                <Hero />
                <Suspense fallback={<div className="min-h-[30vh]" aria-hidden="true" />}>
                    {SECTION_ORDER[view].map((id) => {
                        const Section = SECTION_COMPONENTS[id];
                        return <Section key={id} />;
                    })}
                </Suspense>
            </main>
            <Footer />
            <div className="sr-only" role="status" aria-live="polite">
                {copy.audience.announcements[view]}
            </div>
        </div>
    );
}

export default Portfolio;
