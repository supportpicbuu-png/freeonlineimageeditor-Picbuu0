import { useEffect } from 'react';
import { useAppStore } from '../store/appStore';

/**
 * Hook that binds Ctrl+Z and Ctrl+Shift+Z (Cmd on Mac) to the
 * store's undo/redo functionality.
 *
 * - **Ctrl+Z** → undo (step back in history)
 * - **Ctrl+Shift+Z** → redo (step forward in history)
 *
 * Shortcuts are only active when an image is loaded.
 *
 * Usage:
 * ```tsx
 * useHistory(); // call once at top-level component
 * ```
 */
export function useHistory() {
  const undo = useAppStore((s) => s.undo);
  const redo = useAppStore((s) => s.redo);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only active when an image is loaded
      if (!useAppStore.getState().imageInfo) return;

      // Don't intercept shortcuts while typing in input / textarea
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const isCtrlOrMeta = e.ctrlKey || e.metaKey;
      if (!isCtrlOrMeta) return;

      if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();

        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);
}
