/**
 * backgrounds.ts — Background rendering strategies for the Resizy compositor.
 *
 * Each function draws a background layer onto the given CanvasRenderingContext2D.
 * All functions are pure: same inputs → same visual output.
 */

import type { GradientDirection, TransformState, BackgroundConfig } from '../types';

// ─── Transparent ─────────────────────────────────────────────────────────────

/**
 * Clears the canvas to fully transparent pixels.
 */
export function drawTransparent(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
): void {
  ctx.clearRect(0, 0, w, h);
}

// ─── Solid Color ─────────────────────────────────────────────────────────────

/**
 * Fills the entire canvas with a solid color.
 */
export function drawSolid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  color: string,
): void {
  ctx.save();
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

// ─── Gradient ────────────────────────────────────────────────────────────────

/**
 * Fills the canvas with a linear or radial gradient.
 */
export function drawGradient(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  color1: string,
  color2: string,
  direction: GradientDirection,
): void {
  ctx.save();

  let gradient: CanvasGradient;

  switch (direction) {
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
      gradient = ctx.createRadialGradient(
        w / 2, h / 2, 0,
        w / 2, h / 2, Math.max(w, h) / 2,
      );
      break;
    default: {
      // Exhaustive check
      const _never: never = direction;
      throw new Error(`Unknown gradient direction: ${_never}`);
    }
  }

  gradient.addColorStop(0, color1);
  gradient.addColorStop(1, color2);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

// ─── Blurred Source ──────────────────────────────────────────────────────────

/**
 * Computes cover-fill dimensions (source rect) so `sourceImage` covers (w × h)
 * while preserving aspect ratio.
 */
function computeCoverRect(
  srcW: number,
  srcH: number,
  dstW: number,
  dstH: number,
): { dx: number; dy: number; dw: number; dh: number } {
  const srcAspect = srcW / srcH;
  const dstAspect = dstW / dstH;

  let dw: number;
  let dh: number;

  if (srcAspect > dstAspect) {
    // Source is wider → match height, overflow width
    dh = dstH;
    dw = dstH * srcAspect;
  } else {
    // Source is taller → match width, overflow height
    dw = dstW;
    dh = dstW / srcAspect;
  }

  const dx = (dstW - dw) / 2;
  const dy = (dstH - dh) / 2;

  return { dx, dy, dw, dh };
}

/**
 * Builds a CSS `filter` string from the blur config values.
 *
 * - blurStrength: 0‑100 → maps to 0‑50 px gaussian blur
 * - blurBrightness: -50 to 50 → maps to 50%‑150%
 * - blurContrast: -50 to 50 → maps to 50%‑150%
 * - blurSaturation: -50 to 50 → maps to 0%‑200%
 */
function buildFilterString(config: BackgroundConfig): string {
  const blurPx = (config.blurStrength / 100) * 50;
  const brightness = 100 + config.blurBrightness;
  const contrast = 100 + config.blurContrast;
  const saturate = 100 + config.blurSaturation * 2; // -50→0%, 0→100%, 50→200%

  const parts: string[] = [];
  if (blurPx > 0) parts.push(`blur(${blurPx}px)`);
  if (brightness !== 100) parts.push(`brightness(${brightness}%)`);
  if (contrast !== 100) parts.push(`contrast(${contrast}%)`);
  if (saturate !== 100) parts.push(`saturate(${saturate}%)`);

  return parts.join(' ');
}

/**
 * Draws the source image scaled to cover the canvas, then applies blur,
 * brightness, contrast, saturation, and opacity adjustments.
 *
 * Uses an intermediate off-screen canvas so the blur doesn't bleed at edges:
 * we draw the image larger than the target, apply the blur, then clip to the
 * visible region.
 */
export function drawBlurred(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sourceImage: CanvasImageSource,
  config: BackgroundConfig,
): void {
  const srcW = (sourceImage as HTMLImageElement).naturalWidth
    ?? (sourceImage as HTMLCanvasElement).width;
  const srcH = (sourceImage as HTMLImageElement).naturalHeight
    ?? (sourceImage as HTMLCanvasElement).height;

  if (srcW === 0 || srcH === 0) return;

  // Extra padding to prevent blur-edge artifacts
  const blurPx = (config.blurStrength / 100) * 50;
  const pad = Math.ceil(blurPx * 2);

  // We draw onto a temporary canvas that's padded on all sides
  const tmpW = w + pad * 2;
  const tmpH = h + pad * 2;

  const tmpCanvas = document.createElement('canvas');
  tmpCanvas.width = tmpW;
  tmpCanvas.height = tmpH;
  const tmpCtx = tmpCanvas.getContext('2d');
  if (!tmpCtx) return;

  // Cover-fill onto the padded canvas
  const cover = computeCoverRect(srcW, srcH, tmpW, tmpH);
  tmpCtx.drawImage(sourceImage, cover.dx, cover.dy, cover.dw, cover.dh);

  // Apply CSS filter for blur + adjustments
  const filterStr = buildFilterString(config);
  if (filterStr) {
    // Re-draw with filter applied
    const tmpCanvas2 = document.createElement('canvas');
    tmpCanvas2.width = tmpW;
    tmpCanvas2.height = tmpH;
    const tmpCtx2 = tmpCanvas2.getContext('2d');
    if (tmpCtx2) {
      tmpCtx2.filter = filterStr;
      tmpCtx2.drawImage(tmpCanvas, 0, 0);

      // Copy the center region (without padding) onto the main canvas
      ctx.save();
      ctx.globalAlpha = config.blurOpacity / 100;
      ctx.drawImage(
        tmpCanvas2,
        pad, pad, w, h,  // source rect (center region)
        0, 0, w, h,      // destination rect
      );
      ctx.restore();
      return;
    }
  }

  // Fallback: no filter support — just draw cover-filled
  ctx.save();
  ctx.globalAlpha = config.blurOpacity / 100;
  ctx.drawImage(
    tmpCanvas,
    pad, pad, w, h,
    0, 0, w, h,
  );
  ctx.restore();
}

// ─── Custom Background Image ────────────────────────────────────────────────

/**
 * Draws a custom background image with its own TransformState applied.
 * The image is first scaled to cover the canvas, then the transform
 * (zoom, position, rotation, flip) is applied on top.
 */
export function drawCustomBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  bgImage: CanvasImageSource,
  transform: TransformState,
): void {
  const imgW = (bgImage as HTMLImageElement).naturalWidth
    ?? (bgImage as HTMLCanvasElement).width;
  const imgH = (bgImage as HTMLImageElement).naturalHeight
    ?? (bgImage as HTMLCanvasElement).height;

  if (imgW === 0 || imgH === 0) return;

  ctx.save();

  // Translate to center for rotation/flip
  ctx.translate(w / 2, h / 2);

  // Apply rotation
  if (transform.rotation !== 0) {
    ctx.rotate((transform.rotation * Math.PI) / 180);
  }

  // Apply flip
  ctx.scale(
    transform.flipH ? -1 : 1,
    transform.flipV ? -1 : 1,
  );

  // Apply zoom
  ctx.scale(transform.zoom, transform.zoom);

  // Apply position offset
  ctx.translate(transform.posX, transform.posY);

  // Determine effective dimensions after rotation for cover-fill
  const isRotated90 = transform.rotation === 90 || transform.rotation === 270;
  const effectiveW = isRotated90 ? h : w;
  const effectiveH = isRotated90 ? w : h;

  const cover = computeCoverRect(imgW, imgH, effectiveW, effectiveH);

  ctx.drawImage(
    bgImage,
    cover.dx - effectiveW / 2,
    cover.dy - effectiveH / 2,
    cover.dw,
    cover.dh,
  );

  ctx.restore();
}

// ─── Dispatcher ──────────────────────────────────────────────────────────────

/**
 * Dispatches to the correct background renderer based on BackgroundConfig.type.
 * This is the single entry point used by the compositor.
 */
export function drawBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sourceImage: CanvasImageSource,
  config: BackgroundConfig,
): void {
  switch (config.type) {
    case 'transparent':
      drawTransparent(ctx, w, h);
      break;
    case 'solid':
      drawSolid(ctx, w, h, config.solidColor);
      break;
    case 'gradient':
      drawGradient(
        ctx, w, h,
        config.gradientColor1,
        config.gradientColor2,
        config.gradientDirection,
      );
      break;
    case 'blurred':
      drawBlurred(ctx, w, h, sourceImage, config);
      break;
    case 'custom':
      if (config.customImage) {
        drawCustomBackground(
          ctx, w, h,
          config.customImage,
          config.customImageTransform,
        );
      } else {
        // Fallback to solid white when no custom image provided
        drawSolid(ctx, w, h, '#ffffff');
      }
      break;
    default: {
      const _never: never = config.type;
      throw new Error(`Unknown background type: ${_never}`);
    }
  }
}
