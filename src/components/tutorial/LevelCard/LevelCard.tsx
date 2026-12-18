/**
 * LevelCard Component - Individual level display card
 * 
 * Displays a single tutorial level with:
 * - Level number and title
 * - Completion status
 * - Active state styling
 * - Retro terminal aesthetic
 */

import { type ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export interface LevelCardProps {
    /** Level ID (used in URL) */
    id: string;
    /** Level number for display */
    number: number;
    /** Level title translation key */
    titleKey: string;
    /** Whether this level is completed */
    isCompleted?: boolean;
    /** Whether this is the current active level */
    isActive?: boolean;
    /** Whether this level is locked/unavailable */
    isLocked?: boolean;
    /** Base path for tutorial routes */
    basePath?: string;
}

function LevelCard({
    id,
    number,
    titleKey,
    isCompleted = false,
    isActive = false,
    isLocked = false,
    basePath = '/tutorial',
}: LevelCardProps): ReactElement {
    const { t } = useTranslation('common');
    const cardClasses = [
        'retro-card',
        'p-4',
        'cursor-pointer',
        'transition-[opacity,transform,border-color]',
        isActive && 'retro-card-active',
        isLocked && 'opacity-50 cursor-not-allowed',
    ]
        .filter(Boolean)
        .join(' ');

    const statusIcon = isCompleted ? (
        <span className="text-[var(--color-primary)] terminal-glow" role="img" aria-label={t('tutorial.levelCompleted')}>
            [✓]
        </span>
    ) : isLocked ? (
        <span className="text-[var(--color-text-dim)]" role="img" aria-label={t('tutorial.levelLocked')}>
            [-]
        </span>
    ) : isActive ? (
        <span className="text-[var(--color-secondary)] terminal-glow-amber" role="img" aria-label={t('tutorial.levelCurrent')}>
            [▶]
        </span>
    ) : (
        <span className="text-[var(--color-text-muted)]" role="img" aria-label={t('tutorial.levelNotStarted')}>
            [ ]
        </span>
    );

    const content = (
        <div className={cardClasses}>
            <div className="flex items-center gap-3">
                {/* Status icon */}
                <div className="flex-shrink-0 font-terminal text-lg">
                    {statusIcon}
                </div>

                {/* Level info */}
                <div className="flex-grow min-w-0">
                    <div className="font-terminal text-sm text-[var(--color-text-muted)] mb-1">
                        {t('tutorial.levelNumber', { number: number.toString().padStart(2, '0') })}
                    </div>
                    <div
                        className={`font-terminal text-lg truncate ${isActive
                                ? 'text-[var(--color-primary)] terminal-glow'
                                : 'text-[var(--color-text)]'
                            }`}
                    >
                        {titleKey}
                    </div>
                </div>

                {/* Arrow indicator */}
                {!isLocked && (
                    <div className="flex-shrink-0 font-terminal text-[var(--color-primary)]">
                        {'>'}
                    </div>
                )}
            </div>
        </div>
    );

    if (isLocked) {
        return (
            <div aria-disabled="true" aria-label={`Level ${number}: ${titleKey} (Locked)`}>
                {content}
            </div>
        );
    }

    return (
        <Link
            to={`${basePath}/${id}`}
            aria-current={isActive ? 'step' : undefined}
            aria-label={`Level ${number}: ${titleKey}${isCompleted ? ' (Completed)' : ''}`}
        >
            {content}
        </Link>
    );
}

export default LevelCard;
