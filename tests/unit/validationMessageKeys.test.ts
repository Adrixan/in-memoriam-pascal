/**
 * Every failed validation resolves to a German text (never the English validator message).
 */

import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import de from '@/i18n/locales/de/errors.json';
import en from '@/i18n/locales/en/errors.json';
import { GENERIC_VALIDATION_KEYS, validationMessageKeys } from '@/services/validation/messageKeys';

const resolve = (bundle: unknown, key: string): unknown =>
    key.replace(/^errors:/, '').split('.').reduce<unknown>((node, part) => (node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined), bundle);

const dataFiles = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? dataFiles(join(dir, e.name)) : e.name.endsWith('.ts') ? [join(dir, e.name)] : []));

const errorKeys = [...new Set(dataFiles(join(process.cwd(), 'src', 'data')).flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/errorKey: '([^']+)'/g)].map((m) => m[1] ?? '')))];

describe('validation message keys', () => {
    it('has every generic key in both locales', () => {
        for (const key of [...Object.values(GENERIC_VALIDATION_KEYS), 'errors:validation.genericError']) {
            expect(typeof resolve(de, key), key).toBe('string');
            expect(typeof resolve(en, key), key).toBe('string');
        }
    });

    it('resolves every level rule to a translated text', () => {
        expect(errorKeys.length).toBeGreaterThan(20);
        for (const messageKey of errorKeys) {
            for (const failedRule of Object.keys(GENERIC_VALIDATION_KEYS)) {
                const keys = validationMessageKeys({ success: false, levelCompleted: false, levelId: 'x', messageKey, details: { failedRule } } as never);
                expect(keys.some((k) => typeof resolve(de, k) === 'string'), `${messageKey} ${failedRule}`).toBe(true);
            }
        }
    });

    it('prefers the level text when the locale has one', () => {
        const keys = validationMessageKeys({ success: false, levelCompleted: false, levelId: 'x', messageKey: 'validation.level1.outputMismatch', details: { failedRule: 'output_match' } } as never);
        expect(keys[0]).toBe('errors:level1.outputMismatch');
        expect(typeof resolve(de, keys[0] ?? '')).toBe('string');
    });
});
