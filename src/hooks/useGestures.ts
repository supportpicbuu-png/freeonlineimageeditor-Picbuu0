import { useEffect, useRef, useCallback, type RefObject } from 'react';
import { useAppStore } from '../store/appStore';

/** Minimum and maximum zoom limits. */
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 5.0;

/**
 * Computes the distance between two touch points.
 */
function getTouchDistance(t1: Touch, t2: Touch): number {
  const dx = t1.clientX - t2.clientX;
  const dy = t1.clientY - t2.clientY;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Hook that handles pinch-to-zoom gestures on a canvas element.
 *
 * - Two-finger pinch scales `transform.zoom` proportionally.
 * - Sets `touch-action: none` on the canvas to prevent the browser
 *   from intercepting the gesture for native zoom/scroll.
 * - Clamps zoom to `[MIN_ZOOM, MAX_ZOOM]`.
 * - Commits to history on gesture end.
 *
 * @param canvasRef - React ref to the `<canvas>` element.
 *
 * Usage:
 * ```tsx
 * const canvasRef = useRef<HTMLCanvasElement>(null);
 * useGestures(canvasRef);
 * ```
 */
export function useGestures(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const isPinching = useRef(false);
  const initialDistance = useRef(0);
  const initialZoom = useRef(1);

  const imageInfo = useAppStore((s) => s.imageInfo);
  const setTransform = useAppStore((s) => s.setTransform);
  const pushHistory = useAppStore((s) => s.pushHistory);

  const onTouchStart = useCallback(
    (e: TouchEvent) => {
      if (!useAppStore.getState().imageInfo) return;
      if (e.touches.length !== 2) return;

      isPinching.current = true;
      initialDistance.current = getTouchDistance(e.touches[0], e.touches[1]);
      initialZoom.current = useAppStore.getState().transform.zoom;

      e.preventDefault();
    },
    [],
  );

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isPinching.current || e.touches.length !== 2) return;

      const currentDistance = getTouchDistance(e.touches[0], e.touches[1]);
      const scale = currentDistance / initialDistance.current;
      const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, initialZoom.current * scale));

      setTransform({ zoom: newZoom });
      e.preventDefault();
    },
    [setTransform],
  );

  const onTouchEnd = useCallback(
    (e: TouchEvent) => {
      if (!isPinching.current) return;

      // End pinch when fewer than 2 fingers remain
      if (e.touches.length < 2) {
        isPinching.current = false;
        pushHistory();
      }
    },
    [pushHistory],
  );

  // ── Wheel zoom (Ctrl+Wheel is handled in useKeyboard, but we also
  //    support non-Ctrl wheel on the canvas for quick zooming) ──

  const onWheel = useCallback(
    (e: WheelEvent) => {
      if (!useAppStore.getState().imageInfo) return;

      // Only zoom when Ctrl is held (matches useKeyboard behavior)
      if (!e.ctrlKey && !e.metaKey) return;

      e.preventDefault();

      const { transform } = useAppStore.getState();
      const delta = e.deltaY > 0 ? -0.05 : 0.05;
      const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, transform.zoom + delta));

      setTransform({ zoom: newZoom });
    },
    [setTransform],
  );

  const onWheelEnd = useCallback(() => {
    // Commit zoom change to history after wheel stops.
    // We debounce via a timeout to avoid flooding history.
    pushHistory();
  }, [pushHistory]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageInfo) return;

    // Prevent browser gestures on the canvas
    const previousTouchAction = canvas.style.touchAction;
    canvas.style.touchAction = 'none';

    // Touch events
    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });

    // Wheel zoom (with debounced history push)
    let wheelTimer: ReturnType<typeof setTimeout> | null = null;
    const handleWheel = (e: WheelEvent) => {
      onWheel(e);
      if (wheelTimer) clearTimeout(wheelTimer);
      wheelTimer = setTimeout(onWheelEnd, 300);
    };
    canvas.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      canvas.style.touchAction = previousTouchAction;

      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('wheel', handleWheel);

      if (wheelTimer) clearTimeout(wheelTimer);
    };
  }, [
    canvasRef,
    imageInfo,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onWheel,
    onWheelEnd,
  ]);
}
