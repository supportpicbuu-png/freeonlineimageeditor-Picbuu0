import { useEffect, useRef, type RefObject } from 'react';
import { useAppStore } from '../store/appStore';

/**
 * Renders the composited image onto the given canvas.
 *
 * This is intentionally defined inline rather than imported from
 * `engine/compositor` (which doesn't exist yet). When the compositor
 * module is built, replace this with:
 *
 *   import { renderToCanvas } from '../engine/compositor';
 */
function renderToCanvas(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  state: {
    transform: ReturnType<typeof useAppStore.getState>['transform'];
    cropMode: ReturnType<typeof useAppStore.getState>['cropMode'];
    background: ReturnType<typeof useAppStore.getState>['background'];
    selectedPlatformId: string | null;
    selectedPresetId: string | null;
    customWidth: number;
    customHeight: number;
  },
): void {
  const { transform, background } = state;
  const w = canvas.width;
  const h = canvas.height;

  // Clear
  ctx.clearRect(0, 0, w, h);

  // ── Background ──
  switch (background.type) {
    case 'solid':
      ctx.fillStyle = background.solidColor;
      ctx.fillRect(0, 0, w, h);
      break;

    case 'gradient': {
      let gradient: CanvasGradient;
      switch (background.gradientDirection) {
        case 'horizontal':
          gradient = ctx.createLinearGradient(0, 0, w, 0);
          break;
        case 'vertical':
          gradient = ctx.createLinearGradient(0, 0, 0, h);
          break;
        case 'diagonal':
          gradient = ctx.createLinearGradient(0, 0, w, h);
          break;
        case 'radial':
          gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) / 2);
          break;
      }
      gradient.addColorStop(0, background.gradientColor1);
      gradient.addColorStop(1, background.gradientColor2);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      break;
    }

    case 'blurred': {
      // Draw the source image blurred as background
      ctx.save();
      ctx.filter = [
        `blur(${background.blurStrength}px)`,
        `brightness(${100 + background.blurBrightness}%)`,
        `contrast(${100 + background.blurContrast}%)`,
        `saturate(${100 + background.blurSaturation}%)`,
      ].join(' ');
      ctx.globalAlpha = background.blurOpacity / 100;
      // Draw image scaled to cover the canvas
      const bgScale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
      const bgW = image.naturalWidth * bgScale;
      const bgH = image.naturalHeight * bgScale;
      ctx.drawImage(image, (w - bgW) / 2, (h - bgH) / 2, bgW, bgH);
      ctx.restore();
      break;
    }

    case 'custom':
      if (background.customImage) {
        const ci = background.customImage;
        const ct = background.customImageTransform;
        ctx.save();
        ctx.translate(w / 2 + ct.posX, h / 2 + ct.posY);
        ctx.rotate((ct.rotation * Math.PI) / 180);
        ctx.scale(ct.flipH ? -ct.zoom : ct.zoom, ct.flipV ? -ct.zoom : ct.zoom);
        ctx.drawImage(ci, -ci.naturalWidth / 2, -ci.naturalHeight / 2);
        ctx.restore();
      }
      break;

    case 'transparent':
    default:
      // Draw checkerboard to indicate transparency
      {
        const tileSize = 10;
        for (let y = 0; y < h; y += tileSize) {
          for (let x = 0; x < w; x += tileSize) {
            ctx.fillStyle = (Math.floor(x / tileSize) + Math.floor(y / tileSize)) % 2 === 0
              ? '#ffffff'
              : '#e0e0e0';
            ctx.fillRect(x, y, tileSize, tileSize);
          }
        }
      }
      break;
  }

  // ── Foreground image ──
  ctx.save();

  // Move to canvas center + user offset
  ctx.translate(w / 2 + transform.posX, h / 2 + transform.posY);
  ctx.rotate((transform.rotation * Math.PI) / 180);
  ctx.scale(
    transform.flipH ? -transform.zoom : transform.zoom,
    transform.flipV ? -transform.zoom : transform.zoom,
  );

  // Rounded corners via clip path
  if (background.foregroundRoundedCorners > 0) {
    const imgW = image.naturalWidth;
    const imgH = image.naturalHeight;
    const r = background.foregroundRoundedCorners;
    ctx.beginPath();
    ctx.roundRect(-imgW / 2, -imgH / 2, imgW, imgH, r);
    ctx.clip();
  }

  // Shadow
  if (background.foregroundShadow) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 10;
  }

  ctx.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2);
  ctx.restore();
}

/**
 * Hook that drives the canvas render loop.
 *
 * @param canvasRef - React ref to the `<canvas>` element.
 *
 * The loop runs at display refresh rate (≈60 fps) using
 * `requestAnimationFrame`. It automatically re-reads the latest
 * store state each frame so no subscription wiring is needed
 * beyond what Zustand provides.
 *
 * Usage:
 * ```tsx
 * const canvasRef = useRef<HTMLCanvasElement>(null);
 * useCanvas(canvasRef);
 * return <canvas ref={canvasRef} />;
 * ```
 */
export function useCanvas(canvasRef: RefObject<HTMLCanvasElement | null>) {
  // We track the rAF id for cleanup
  const rafRef = useRef<number>(0);

  // Subscribe to state changes that should trigger re-render.
  // We read these via the hook so React knows about them for
  // the dependency array, but the actual render reads from getState()
  // to always get the latest snapshot inside the rAF callback.
  const imageInfo = useAppStore((s) => s.imageInfo);
  const transform = useAppStore((s) => s.transform);
  const cropMode = useAppStore((s) => s.cropMode);
  const background = useAppStore((s) => s.background);
  const selectedPlatformId = useAppStore((s) => s.selectedPlatformId);
  const selectedPresetId = useAppStore((s) => s.selectedPresetId);
  const customWidth = useAppStore((s) => s.customWidth);
  const customHeight = useAppStore((s) => s.customHeight);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageInfo) {
      // Nothing to render — clear canvas if present
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let active = true;

    const draw = () => {
      if (!active) return;

      // Always read the freshest state
      const s = useAppStore.getState();
      if (!s.imageInfo) return;

      renderToCanvas(ctx, canvas, s.imageInfo.element, {
        transform: s.transform,
        cropMode: s.cropMode,
        background: s.background,
        selectedPlatformId: s.selectedPlatformId,
        selectedPresetId: s.selectedPresetId,
        customWidth: s.customWidth,
        customHeight: s.customHeight,
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      active = false;
      cancelAnimationFrame(rafRef.current);
    };
    // Re-start the loop whenever any rendering-relevant state changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    imageInfo,
    transform,
    cropMode,
    background,
    selectedPlatformId,
    selectedPresetId,
    customWidth,
    customHeight,
    canvasRef,
  ]);
}
