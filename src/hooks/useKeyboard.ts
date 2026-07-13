import { useEffect, useRef } from 'react';
import { useAppStore } from '../store/appStore';

/** Normal arrow-key step in pixels. */
const STEP = 5;
/** Shift+arrow step in pixels. */
const SHIFT_STEP = 20;
/** Zoom increment per Ctrl+Wheel tick. */
const ZOOM_STEP = 0.05;
/** Zoom boundaries. */
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 5.0;

/**
 * Clamp a number between min and max.
 */
function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Returns `true` if the active element is a form input where we
 * should NOT intercept keyboard shortcuts.
 */
function isInputFocused(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Hook that registers all keyboard shortcuts for the image editor.
 *
 * | Shortcut             | Action                        |
 * |----------------------|-------------------------------|
 * | Arrow keys           | Move image by 5 px            |
 * | Shift + Arrow keys   | Move image by 20 px           |
 * | Ctrl + Mouse Wheel   | Zoom in / out                 |
 * | Delete / Backspace   | Remove custom background image|
 *
 * All shortcuts are only active when an image is loaded and focus
 * is not inside a form control.
 *
 * **Note:** Ctrl+Z / Ctrl+Shift+Z are handled by `useHistory` to
 * keep concerns separated.
 *
 * Usage:
 * ```tsx
 * useKeyboard(); // call once at top-level component
 * ```
 */
export function useKeyboard() {
  const setTransform = useAppStore((s) => s.setTransform);
  const setBackground = useAppStore((s) => s.setBackground);
  const pushHistory = useAppStore((s) => s.pushHistory);

  // Debounce timer for committing arrow-key moves to history.
  // Rapid key repeats shouldn't flood the undo stack.
  const moveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!useAppStore.getState().imageInfo) return;
      if (isInputFocused(e.target)) return;

      const step = e.shiftKey ? SHIFT_STEP : STEP;
      const { transform } = useAppStore.getState();

      switch (e.key) {
        // ── Arrow keys → pan ──
        case 'ArrowUp':
          e.preventDefault();
          setTransform({ posY: transform.posY - step });
          debouncedPushHistory();
          break;

        case 'ArrowDown':
          e.preventDefault();
          setTransform({ posY: transform.posY + step });
          debouncedPushHistory();
          break;

        case 'ArrowLeft':
          e.preventDefault();
          setTransform({ posX: transform.posX - step });
          debouncedPushHistory();
          break;

        case 'ArrowRight':
          e.preventDefault();
          setTransform({ posX: transform.posX + step });
          debouncedPushHistory();
          break;

        // ── Delete → remove custom background image ──
        case 'Delete':
        case 'Backspace':
          // Only act on Delete if not in an input
          e.preventDefault();
          setBackground({ customImage: null });
          pushHistory();
          break;

        default:
          break;
      }
    };

    /**
     * Ctrl+Wheel zoom is handled in useGestures on the canvas element
     * for better scoping. This window-level listener acts as a fallback
     * when the canvas doesn't have focus but the user scrolls with Ctrl
     * held. It's a no-op if the event already originated on the canvas
     * (useGestures already called preventDefault).
     */
    const handleWheel = (e: WheelEvent) => {
      if (!useAppStore.getState().imageInfo) return;
      if (!e.ctrlKey && !e.metaKey) return;

      // Don't double-handle if the canvas already caught it
      if (e.defaultPrevented) return;

      e.preventDefault();

      const { transform } = useAppStore.getState();
      const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
      const newZoom = clamp(transform.zoom + delta, MIN_ZOOM, MAX_ZOOM);
      setTransform({ zoom: newZoom });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
      if (moveTimer.current) clearTimeout(moveTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setTransform, setBackground, pushHistory]);

  /**
   * Debounce history pushes from rapid arrow key presses.
   * Commits only after 400 ms of no key activity.
   */
  function debouncedPushHistory() {
    if (moveTimer.current) clearTimeout(moveTimer.current);
    moveTimer.current = setTimeout(() => {
      pushHistory();
    }, 400);
  }
}
