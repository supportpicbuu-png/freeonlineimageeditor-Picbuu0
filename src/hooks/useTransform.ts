import { useEffect, useRef, useCallback, type RefObject } from 'react';
import { useAppStore } from '../store/appStore';

/**
 * Hook that enables mouse-drag and single-touch-drag on a canvas element
 * to pan the foreground image by updating `transform.posX` / `transform.posY`.
 *
 * While dragging the cursor changes to `grabbing`; on release it returns
 * to `grab`. All listeners are passive-safe and cleaned up on unmount.
 *
 * @param canvasRef - React ref to the `<canvas>` element.
 *
 * Usage:
 * ```tsx
 * const canvasRef = useRef<HTMLCanvasElement>(null);
 * useTransform(canvasRef);
 * ```
 */
export function useTransform(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const imageInfo = useAppStore((s) => s.imageInfo);
  const setTransform = useAppStore((s) => s.setTransform);
  const pushHistory = useAppStore((s) => s.pushHistory);

  // ─── Mouse Drag ───────────────────────────────────────────

  const onMouseDown = useCallback(
    (e: MouseEvent) => {
      if (!useAppStore.getState().imageInfo) return;
      // Only primary button
      if (e.button !== 0) return;

      isDragging.current = true;
      lastPos.current = { x: e.clientX, y: e.clientY };

      const canvas = canvasRef.current;
      if (canvas) canvas.style.cursor = 'grabbing';

      e.preventDefault();
    },
    [canvasRef],
  );

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging.current) return;

      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      lastPos.current = { x: e.clientX, y: e.clientY };

      const { transform } = useAppStore.getState();
      setTransform({
        posX: transform.posX + dx,
        posY: transform.posY + dy,
      });
    },
    [setTransform],
  );

  const onMouseUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;

    const canvas = canvasRef.current;
    if (canvas) canvas.style.cursor = 'grab';

    // Commit drag to history
    pushHistory();
  }, [canvasRef, pushHistory]);

  // ─── Touch Drag (single finger) ──────────────────────────

  const onTouchStart = useCallback(
    (e: TouchEvent) => {
      if (!useAppStore.getState().imageInfo) return;
      // Only handle single-finger touch here (pinch is in useGestures)
      if (e.touches.length !== 1) return;

      const touch = e.touches[0];
      isDragging.current = true;
      lastPos.current = { x: touch.clientX, y: touch.clientY };
    },
    [],
  );

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging.current || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const dx = touch.clientX - lastPos.current.x;
      const dy = touch.clientY - lastPos.current.y;
      lastPos.current = { x: touch.clientX, y: touch.clientY };

      const { transform } = useAppStore.getState();
      setTransform({
        posX: transform.posX + dx,
        posY: transform.posY + dy,
      });

      // Prevent page scroll while dragging the image
      e.preventDefault();
    },
    [setTransform],
  );

  const onTouchEnd = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    pushHistory();
  }, [pushHistory]);

  // ─── Effect: attach / detach listeners ────────────────────

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageInfo) return;

    // Set initial cursor
    canvas.style.cursor = 'grab';

    // Mouse events: down on canvas, move/up on window (so drag continues outside)
    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch events on canvas
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);

      canvas.style.cursor = '';
    };
  }, [
    canvasRef,
    imageInfo,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  ]);
}
