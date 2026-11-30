'use client';

import React from 'react';
import { Container } from '../layout/Container';
import { CollapsibleSection } from './CollapsibleSection';
import { Education } from './Education';
import { Experiences } from './Experiences';
import { useLanguage } from '../../i18n/LanguageContext';

export const CareerSection: React.FC = () => {
    const { copy } = useLanguage();

    return (
        <section
            id="experience"
            className="border-b border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-700 dark:bg-neutral-800 sm:py-20"
        >
            <Container>
                <CollapsibleSection
                    id="experience"
                    label={copy.career.title}
                    header={
                        <div className="prose-readable">
                            <h2 className="text-3xl font-bold sm:text-4xl">
                                {copy.career.title}
                            </h2>
                            <p className="mb-0 mt-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                                {copy.career.subtitle}
                            </p>
                        </div>
                    }
                >
                    <Experiences />
                    <Education />
                </CollapsibleSection>
            </Container>
        </section>
    );
};

export default CareerSection;
