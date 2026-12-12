/**
 * Editor Store - the free editor's program
 *
 * The tutorial keeps the code of each level in the tutorial store; this store
 * only remembers what the user was writing in the free editor.
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { editorStorage } from '@/lib/storage';

export const DEFAULT_FREE_CODE = `program HelloWorld;
{ Welcome to the free editor! }

begin
  WriteLn('Hello, World!');
end.
`;

interface EditorStore {
    /** Program in the free editor */
    freeCode: string;

    /** Replace the program */
    setFreeCode: (code: string) => void;

    /** Back to the welcome program */
    resetFreeCode: () => void;

    /** The user's own program, kept while an example replaced it */
    stashedCode: string | null;

    /** Example shown in the editor since it was opened (not persisted) */
    openedExampleId: string | null;

    /** Run the opened example once the interpreter is ready (not persisted) */
    pendingRun: boolean;

    /** Open an example; keepCurrent stashes the current program so it can be restored */
    openExample: (id: string, code: string, keepCurrent: boolean, run: boolean) => void;

    /** Clear the run request and report whether there was one */
    takePendingRun: () => boolean;

    /** Bring back the stashed program */
    restoreStashedCode: () => void;
}

export const useEditorStore = create<EditorStore>()(
    persist(
        (set, get) => ({
            freeCode: DEFAULT_FREE_CODE,

            setFreeCode: (freeCode) => {
                set({ freeCode });
            },

            resetFreeCode: () => {
                set({ freeCode: DEFAULT_FREE_CODE, openedExampleId: null });
            },

            stashedCode: null,
            openedExampleId: null,
            pendingRun: false,

            openExample: (id, code, keepCurrent, run) => {
                set((state) => ({
                    freeCode: code,
                    stashedCode: keepCurrent ? state.freeCode : state.stashedCode,
                    openedExampleId: id,
                    pendingRun: run,
                }));
            },

            takePendingRun: () => {
                const pending = get().pendingRun;
                if (pending) set({ pendingRun: false });
                return pending;
            },

            restoreStashedCode: () => {
                set((state) => (state.stashedCode === null
                    ? state
                    : { freeCode: state.stashedCode, stashedCode: null, openedExampleId: null }));
            },
        }),
        {
            name: 'editor-storage',
            storage: createJSONStorage(() => editorStorage),
            partialize: (state) => ({ freeCode: state.freeCode, stashedCode: state.stashedCode }),
        },
    ),
);
