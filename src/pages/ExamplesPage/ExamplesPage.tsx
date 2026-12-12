/**
 * Examples Page - every code example, grouped by topic
 *
 * Each example opens in the free editor; the user's own program is stashed, not lost.
 */

import { type ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { codeExamples, type CodeExample } from '@/data/examples';
import { openExample } from '@/lib/openExample';

/** Topics in the order a beginner meets them. */
const CATEGORY_ORDER: readonly CodeExample['category'][] = [
    'basic',
    'control-structures',
    'procedures-functions',
    'data-structures',
    'strings',
    'algorithms',
];

function ExamplesPage(): ReactElement {
    const { t } = useTranslation('common');

    return (
        <main className="container mx-auto px-4 py-10 md:py-14 max-w-4xl" role="main">
            <h1 className="font-pixel text-xl md:text-2xl text-[var(--color-primary)] terminal-glow mb-4">
                {t('examplesPage.title')}
            </h1>
            <p className="font-terminal text-lg text-[var(--color-text-muted)] mb-10">
                {t('examplesPage.description')}
            </p>

            {CATEGORY_ORDER.map((category) => {
                const examples = codeExamples.filter((example) => example.category === category);
                if (examples.length === 0) return null;
                return (
                    <section key={category} className="mb-10" aria-labelledby={`examples-${category}`}>
                        <h2
                            id={`examples-${category}`}
                            className="font-pixel text-sm text-[var(--color-secondary)] mb-2"
                        >
                            {t(`home.examples.categories.${category}`)}
                        </h2>
                        <ul className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
                            {examples.map((example) => (
                                <li key={example.id} className="py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                                    <div className="flex-grow min-w-0">
                                        <h3 className="font-terminal text-xl text-[var(--color-primary)]">
                                            {t(`levels:${example.titleKey}`)}
                                        </h3>
                                        <p className="font-terminal text-base text-[var(--color-text-muted)]">
                                            {t(`levels:${example.descriptionKey}`)}
                                        </p>
                                    </div>
                                    <Link
                                        to="/editor"
                                        onClick={() => openExample(example)}
                                        className="retro-btn retro-btn-ghost flex-shrink-0 self-start sm:self-center"
                                    >
                                        {t('examplesPage.openInEditor')}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                );
            })}

            <Link to="/" className="retro-btn retro-btn-ghost">
                {t('examplesPage.back')}
            </Link>
        </main>
    );
}

export default ExamplesPage;
