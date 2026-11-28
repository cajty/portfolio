'use client';

import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { useLanguage } from '../../i18n/LanguageContext';

export function ProofStrip() {
    const { copy } = useLanguage();

    return (
        <section
            aria-label={copy.proof.items.map((item) => `${item.value} ${item.label}`).join(', ')}
            className="border-y border-neutral-200/70 bg-white/80 py-8 dark:border-neutral-700/70 dark:bg-neutral-900/60 sm:py-10"
        >
            <Container>
                <dl className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4">
                    {copy.proof.items.map((item, index) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            className="text-center"
                        >
                            <dt className="sr-only">{item.label}</dt>
                            <dd>
                                <span className="block text-2xl font-bold text-blue-600 dark:text-blue-400 sm:text-3xl md:text-4xl">
                                    {item.value}
                                </span>
                                <span className="mt-1 block text-sm text-neutral-600 dark:text-neutral-400">
                                    {item.label}
                                </span>
                            </dd>
                        </motion.div>
                    ))}
                </dl>
            </Container>
        </section>
    );
}

export default ProofStrip;
