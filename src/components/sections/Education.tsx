'use client';

import { useLanguage } from '../../i18n/LanguageContext';

export function Education() {
    const { copy } = useLanguage();

    return (
        <div className="mt-12">
            <h3 className="text-2xl font-bold">{copy.career.education}</h3>
            <ul className="mt-6 space-y-6">
                {copy.education.items.map((item) => (
                    <li key={item.degree}>
                        <article className="rounded-lg border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-700 dark:bg-neutral-800 sm:p-6">
                            <p className="mb-0 inline-flex rounded-md border border-neutral-300 bg-neutral-100 px-3 py-1 text-base font-bold text-neutral-800 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-100">
                                {item.year}
                            </p>
                            <h4 className="mt-3 text-xl font-bold text-neutral-900 dark:text-neutral-100">
                                {item.degree}
                            </h4>
                            <p className="mb-0 mt-1 text-base font-bold text-neutral-700 dark:text-neutral-300">
                                {item.school}
                            </p>
                            <p className="mt-2 max-w-prose text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                                {item.description}
                            </p>
                        </article>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Education;
