'use client';

import { lazy, Suspense } from 'react';
import type { ComponentType } from 'react';
import { Hero } from './sections/Hero';
import { SECTION_ORDER, type SectionId } from '../lib/audience';
import { useAudience } from './audience/AudienceProvider';

const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Projects = lazy(() => import('./sections/Projects'));
const CareerSection = lazy(() => import('./sections/CareerSection'));
const Contact = lazy(() => import('./sections/Contact'));

const SECTION_COMPONENTS: Record<SectionId, ComponentType> = {
    about: About,
    skills: Skills,
    projects: Projects,
    experience: CareerSection,
    contact: Contact,
};

export function HomeSections() {
    const { view } = useAudience();

    return (
        <>
            <Hero />
            <Suspense fallback={<div className="min-h-[30vh]" aria-hidden="true" />}>
                {SECTION_ORDER[view].map((id) => {
                    const Section = SECTION_COMPONENTS[id];
                    return <Section key={id} />;
                })}
            </Suspense>
        </>
    );
}

export default HomeSections;
