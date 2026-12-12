/**
 * Integration tests for editorStore (the free editor's program)
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { act } from '@testing-library/react';

vi.mock('@/lib/storage', () => ({
    editorStorage: {
        getItem: vi.fn().mockReturnValue(null),
        setItem: vi.fn(),
        removeItem: vi.fn(),
    },
}));

import { DEFAULT_FREE_CODE, useEditorStore } from '@/stores/editorStore';

describe('editorStore', () => {
    beforeEach(() => {
        act(() => {
            useEditorStore.getState().resetFreeCode();
        });
    });

    it('starts with the welcome program', () => {
        expect(useEditorStore.getState().freeCode).toBe(DEFAULT_FREE_CODE);
    });

    it('stores the code the user writes', () => {
        act(() => {
            useEditorStore.getState().setFreeCode("program X; begin WriteLn('x'); end.");
        });
        expect(useEditorStore.getState().freeCode).toContain('program X');
    });

    it('can be reset to the welcome program', () => {
        act(() => {
            useEditorStore.getState().setFreeCode('something else');
            useEditorStore.getState().resetFreeCode();
        });
        expect(useEditorStore.getState().freeCode).toBe(DEFAULT_FREE_CODE);
    });

    it('stashes the user program when an example replaces it and restores it', () => {
        act(() => {
            useEditorStore.setState({ stashedCode: null });
            useEditorStore.getState().setFreeCode('program Mine; begin end.');
            useEditorStore.getState().openExample('ex', 'program Example; begin end.', true, true);
        });
        expect(useEditorStore.getState().freeCode).toBe('program Example; begin end.');
        expect(useEditorStore.getState().stashedCode).toBe('program Mine; begin end.');
        expect(useEditorStore.getState().openedExampleId).toBe('ex');
        expect(useEditorStore.getState().takePendingRun()).toBe(true);
        expect(useEditorStore.getState().takePendingRun()).toBe(false);
        act(() => {
            useEditorStore.getState().openExample('other', 'program Other; begin end.', false, false);
        });
        expect(useEditorStore.getState().stashedCode).toBe('program Mine; begin end.');
        act(() => {
            useEditorStore.getState().restoreStashedCode();
        });
        expect(useEditorStore.getState().freeCode).toBe('program Mine; begin end.');
        expect(useEditorStore.getState().stashedCode).toBeNull();
        expect(useEditorStore.getState().openedExampleId).toBeNull();
    });
});
