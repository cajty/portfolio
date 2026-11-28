'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Code, Brain, Database, Cloud, Globe, Users } from 'lucide-react';
import { Container } from '../layout/Container';
import { useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

const cardIcons = [Code, Brain, Database, Cloud, Globe, Users];

export function About() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { copy } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
      <section
          ref={containerRef}
          id="about"
          className="relative py-12 sm:py-20 overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-50 dark:from-neutral-900 dark:to-neutral-800"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {[...Array(3)].map((_, i) => (
              <motion.div
                  key={i}
                  className="absolute rounded-full mix-blend-multiply filter blur-xl opacity-20 bg-blue-500"
                  animate={{
                    x: [0, 50, 0],
                    y: [0, 30, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    delay: i * 2,
                    ease: "easeInOut",
                  }}
                  style={{
                    width: 200 + i * 100,
                    height: 200 + i * 100,
                    left: `${20 + i * 30}%`,
                    top: `${10 + i * 20}%`,
                  }}
              />
          ))}
        </div>

        <Container className="relative z-10">
          <motion.div
              style={{ opacity, y }}
              className="space-y-12"
          >
            {/* Header */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="max-w-3xl space-y-4 text-left"
            >
              <motion.h2
                  variants={itemVariants}
                  className="text-3xl md:text-4xl font-bold"
              >
                {copy.about.title}
              </motion.h2>
              <motion.div
                  variants={itemVariants}
                  className="w-20 h-1 bg-blue-500 rounded-full"
              />
            </motion.div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Left Column */}
              <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-8"
              >
                {/* About Text */}
                <motion.div
                    variants={itemVariants}
                    className="prose dark:prose-invert max-w-none space-y-4"
                >
                  {copy.about.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-base leading-relaxed sm:text-lg md:text-xl">
                      {paragraph}
                    </p>
                  ))}
                </motion.div>

                {/* Quick Facts */}
                <motion.div
                    variants={itemVariants}
                    className="space-y-6"
                >
                  <h3 className="text-xl md:text-2xl font-semibold">{copy.about.quickFactsTitle}</h3>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    {copy.about.facts.map((fact, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ scale: 1.02, x: 5 }}
                            className="flex items-center gap-2 p-2.5 rounded-lg bg-white/50 dark:bg-neutral-800/50 backdrop-blur-sm
                               shadow-sm hover:shadow-md transition-all duration-300 sm:gap-3 sm:p-3"
                        >
                          <span className="text-lg sm:text-2xl" aria-hidden="true">{fact.emoji}</span>
                          <span className="text-xs sm:text-base md:text-lg">{fact.text}</span>
                        </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Column - Skills Grid */}
              <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 gap-3 sm:gap-4"
              >
                {copy.about.cards.map((card, index) => {
                  const Icon = cardIcons[index] || Code;
                  return (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        onFocus={() => setActiveCard(index)}
                        onBlur={() => setActiveCard(null)}
                        tabIndex={0}
                        className={`relative p-4 sm:p-6 rounded-xl transition-all duration-300 cursor-pointer
                    backdrop-blur-sm transform-gpu
                    ${activeCard === index
                            ? 'bg-blue-500 text-white shadow-lg scale-105'
                            : 'bg-white/80 dark:bg-neutral-800/80 hover:bg-blue-50 dark:hover:bg-neutral-700/80'
                        }`}
                        onMouseEnter={() => setActiveCard(index)}
                        onMouseLeave={() => setActiveCard(null)}
                    >
                      {/* Card Background Animation */}
                      <motion.div
                          className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10"
                          animate={{
                            opacity: activeCard === index ? 1 : 0,
                            scale: activeCard === index ? 1.05 : 1,
                          }}
                          transition={{ duration: 0.3 }}
                          aria-hidden="true"
                      />

                      {/* Card Content */}
                      <div className="relative z-10">
                        <Icon
                            className={`w-7 h-7 mb-3 sm:w-8 sm:h-8 sm:mb-4 transition-colors duration-300
                        ${activeCard === index ? 'text-white' : 'text-blue-500'}`}
                            aria-hidden="true"
                        />
                        <h3 className="text-sm font-semibold mb-2 leading-snug sm:text-lg">{card.title}</h3>
                        <p className={`text-xs sm:text-sm transition-colors duration-300
                      ${activeCard === index ? 'text-white' : 'text-gray-600 dark:text-gray-300'}`}
                        >
                          {card.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>
  );
}

export default About;
