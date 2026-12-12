/**
 * Opens a code example in the free editor. The user's own program is stashed
 * (not overwritten), so the editor can offer to bring it back.
 */

import { codeExamples, type CodeExample } from '@/data/examples';
import { DEFAULT_FREE_CODE, useEditorStore } from '@/stores/editorStore';

export function openExample(example: CodeExample, run = false): void {
    const { freeCode, openExample: open } = useEditorStore.getState();
    const isOwnCode = freeCode.trim() !== ''
        && freeCode !== DEFAULT_FREE_CODE
        && !codeExamples.some((e) => e.code === freeCode);
    open(example.id, example.code, isOwnCode, run);
}
