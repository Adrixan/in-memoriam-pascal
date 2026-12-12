/**
 * i18n keys for a failed level validation (namespace `errors`).
 */

import type { LevelValidationResult } from './SolutionValidator';

/** Generic message per failed rule, used when a level has no translated message of its own. */
export const GENERIC_VALIDATION_KEYS: Record<string, string> = {
    output_match: 'errors:validation.outputMismatch',
    output_contains: 'errors:validation.outputMismatch',
    code_contains: 'errors:validation.missingKeyword',
    code_pattern: 'errors:validation.genericError',
    compiles: 'errors:validation.compilationFailed',
    no_runtime_error: 'errors:validation.runtimeError',
};

/**
 * Translation keys for a failed validation, most specific first. Level rules name keys like
 * `validation.level1.outputMismatch`; the locales keep them as `level1.outputMismatch`. The
 * generic key last keeps English validator text out of the German UI.
 */
export function validationMessageKeys(result: LevelValidationResult): string[] {
    const specific = (result.messageKey ?? '').replace(/^validation\.(level\d+\.)/, '$1');
    const generic = GENERIC_VALIDATION_KEYS[result.details?.failedRule ?? ''] ?? 'errors:validation.genericError';
    return specific ? [`errors:${specific}`, generic] : [generic];
}
