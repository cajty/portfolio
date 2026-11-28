'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Container } from '../layout/Container';
import { Education } from './Education';
import { Experiences } from './Experiences';
import { useLanguage } from '../../i18n/LanguageContext';

type Tab = 'education' | 'experiences';

interface TabButtonProps {
    isActive: boolean;
    onClick: () => void;
    controls: string;
    children: React.ReactNode;
}

const TabButton: React.FC<TabButtonProps> = ({ isActive, onClick, controls, children }) => {
    return (
        <button
            onClick={onClick}
            role="tab"
            aria-selected={isActive}
            aria-controls={controls}
            className={`group relative py-2 text-xl sm:text-2xl font-bold transition-all duration-300 ${
                isActive
                    ? 'text-neutral-900 dark:text-white'
                    : 'text-neutral-500 dark:text-neutral-400'
            }`}
        >
            <span className="relative z-10 px-1">
                {children}
            </span>

            {/* Active underline */}
            <div
                className={`absolute bottom-0 left-0 h-0.5 bg-blue-500 transition-all duration-300
                    ${isActive ? 'w-full' : 'w-0'}`}
                aria-hidden="true"
            />
        </button>
    );
};

export const CareerSection: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('experiences');
    const [contentHeight, setContentHeight] = useState<number>(0);
    const contentRef = useRef<HTMLDivElement>(null);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const { language, copy } = useLanguage();

    // Keep the panel sized to its content across tab, language, and viewport changes
    useEffect(() => {
        const element = contentRef.current;
        if (!element) return;

        const updateHeight = () => setContentHeight(element.scrollHeight);
        updateHeight();

        const observer = new ResizeObserver(updateHeight);
        observer.observe(element);

        return () => observer.disconnect();
    }, [activeTab, language]);

    const handleTabChange = (tab: Tab) => {
        if (tab !== activeTab && !isTransitioning) {
            setIsTransitioning(true);
            setActiveTab(tab);
            setTimeout(() => setIsTransitioning(false), 300);
        }
    };

    return (
        <section id="experience" className="relative overflow-hidden bg-gradient-to-b from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-800 py-12 sm:py-20">
            <Container>
                <div className="relative max-w-6xl mx-auto">
                    {/* Tabs Navigation */}
                    <nav
                        className="relative z-10 flex gap-8 sm:gap-12 py-4 sm:py-6 mb-6 sm:mb-8 bg-white/95 border-b border-neutral-200 dark:border-neutral-700 dark:bg-neutral-900/95"
                        role="tablist"
                        aria-label={copy.career.experiences}
                    >
                        <TabButton
                            isActive={activeTab === 'experiences'}
                            onClick={() => handleTabChange('experiences')}
                            controls="career-panel"
                        >
                            {copy.career.experiences}
                        </TabButton>
                        <TabButton
                            isActive={activeTab === 'education'}
                            onClick={() => handleTabChange('education')}
                            controls="career-panel"
                        >
                            {copy.career.education}
                        </TabButton>
                    </nav>

                    {/* Content Container with Fixed Height */}
                    <div
                        style={{ height: contentHeight }}
                        className="relative transition-all duration-300 ease-in-out"
                        role="tabpanel"
                        id="career-panel"
                    >
                        {/* Content Wrapper */}
                        <div
                            ref={contentRef}
                            className={`absolute w-full transition-all duration-300 ${
                                isTransitioning
                                    ? 'opacity-0 translate-y-4'
                                    : 'opacity-100 translate-y-0'
                            }`}
                        >
                            {activeTab === 'education' ? <Education /> : <Experiences />}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default CareerSection;
