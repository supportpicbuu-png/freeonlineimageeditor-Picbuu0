/**
 * compositor.ts — Pure render pipeline for the Resizy image resizer.
 *
 * Deterministic: same inputs always produce the same visual output.
 * Two main exports:
 *   • renderToCanvas  — full composite (background → foreground)
 *   • createWorkingBitmap — downscaled copy for live preview
 */

import type { TransformState, CropMode, BackgroundConfig } from '../types';
import { drawBackground } from './backgrounds';

// ─── Constants ───────────────────────────────────────────────────────────────

/** Maximum dimension for the live-preview working bitmap. */
const MAX_PREVIEW_SIZE = 1200;

/** Minimum canvas dimension we'll accept. */
const MIN_DIMENSION = 1;

// ─── Geometry Helpers ────────────────────────────────────────────────────────

interface DrawRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Returns the dimensions of the source image taking rotation into account.
 * A 90° or 270° rotation swaps width and height.
 */
function getRotatedDimensions(
  srcW: number,
  srcH: number,
  rotation: number,
): { w: number; h: number } {
  const isRotated90 = rotation === 90 || rotation === 270;
  return {
    w: isRotated90 ? srcH : srcW,
    h: isRotated90 ? srcW : srcH,
  };
}

/**
 * Computes the destination rectangle for "fill" crop mode.
 * The image covers the entire target area — some edges may be clipped.
 */
function computeFillRect(
  srcW: number,
  srcH: number,
  tgtW: number,
  tgtH: number,
): DrawRect {
  const srcAspect = srcW / srcH;
  const tgtAspect = tgtW / tgtH;

  let w: number;
  let h: number;

  if (srcAspect > tgtAspect) {
    // Source wider than target → match height
    h = tgtH;
    w = tgtH * srcAspect;
  } else {
    // Source taller than target → match width
    w = tgtW;
    h = tgtW / srcAspect;
  }

  return {
    x: (tgtW - w) / 2,
    y: (tgtH - h) / 2,
    w,
    h,
  };
}

/**
 * Computes the destination rectangle for "fit" crop mode.
 * The full image is visible — empty space may appear around it.
 */
function computeFitRect(
  srcW: number,
  srcH: number,
  tgtW: number,
  tgtH: number,
): DrawRect {
  const srcAspect = srcW / srcH;
  const tgtAspect = tgtW / tgtH;

  let w: number;
  let h: number;

  if (srcAspect > tgtAspect) {
    // Source wider → constrain by width
    w = tgtW;
    h = tgtW / srcAspect;
  } else {
    // Source taller → constrain by height
    h = tgtH;
    w = tgtH * srcAspect;
  }

  return {
    x: (tgtW - w) / 2,
    y: (tgtH - h) / 2,
    w,
    h,
  };
}

// ─── Foreground Drawing ──────────────────────────────────────────────────────

/**
 * Draws a foreground drop shadow if `foregroundShadow` is enabled.
 */
function drawForegroundShadow(
  ctx: CanvasRenderingContext2D,
  rect: DrawRect,
  cornerRadius: number,
): void {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = 'rgba(0, 0, 0, 1)';

  if (cornerRadius > 0) {
    roundedRect(ctx, rect.x, rect.y, rect.w, rect.h, cornerRadius);
    ctx.fill();
  } else {
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  }

  ctx.restore();
}

/**
 * Draws a rounded rectangle path on the context (does not fill/stroke).
 */
function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.arcTo(x + w, y, x + w, y + radius, radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
  ctx.lineTo(x + radius, y + h);
  ctx.arcTo(x, y + h, x, y + h - radius, radius);
  ctx.lineTo(x, y + radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.closePath();
}

/**
 * Draws the foreground image with all transforms applied.
 *
 * Order of operations (in canvas space):
 * 1. Translate to the image center position
 * 2. Apply user position offset (posX, posY)
 * 3. Apply rotation
 * 4. Apply flip (scaleX/Y = ±1)
 * 5. Apply zoom
 * 6. Draw the image centered at origin
 */
function drawForeground(
  ctx: CanvasRenderingContext2D,
  sourceImage: CanvasImageSource,
  srcW: number,
  srcH: number,
  tgtW: number,
  tgtH: number,
  cropMode: CropMode,
  transform: TransformState,
  background: BackgroundConfig,
): void {
  // Compute base rect from rotated source dimensions
  const rotDims = getRotatedDimensions(srcW, srcH, transform.rotation);
  const baseRect = cropMode === 'fill'
    ? computeFillRect(rotDims.w, rotDims.h, tgtW, tgtH)
    : computeFitRect(rotDims.w, rotDims.h, tgtW, tgtH);

  // Apply zoom to the rect
  const zoomedRect: DrawRect = {
    x: baseRect.x,
    y: baseRect.y,
    w: baseRect.w * transform.zoom,
    h: baseRect.h * transform.zoom,
  };

  // Center the zoomed rect
  zoomedRect.x = (tgtW - zoomedRect.w) / 2 + transform.posX;
  zoomedRect.y = (tgtH - zoomedRect.h) / 2 + transform.posY;

  // Draw shadow underneath if enabled
  if (background.foregroundShadow) {
    drawForegroundShadow(ctx, zoomedRect, background.foregroundRoundedCorners);
  }

  ctx.save();

  // Clip to rounded corners if needed
  if (background.foregroundRoundedCorners > 0) {
    roundedRect(
      ctx,
      zoomedRect.x,
      zoomedRect.y,
      zoomedRect.w,
      zoomedRect.h,
      background.foregroundRoundedCorners,
    );
    ctx.clip();
  }

  // Move origin to the center of the zoomed rect
  const cx = zoomedRect.x + zoomedRect.w / 2;
  const cy = zoomedRect.y + zoomedRect.h / 2;
  ctx.translate(cx, cy);

  // Apply rotation
  if (transform.rotation !== 0) {
    ctx.rotate((transform.rotation * Math.PI) / 180);
  }

  // Apply flip
  const scaleX = transform.flipH ? -1 : 1;
  const scaleY = transform.flipV ? -1 : 1;
  if (scaleX !== 1 || scaleY !== 1) {
    ctx.scale(scaleX, scaleY);
  }

  // After rotation, the image dimensions need to be un-rotated back to original
  // because we draw the source in its native orientation and rotation is
  // handled by the context transform.
  const isRotated90 = transform.rotation === 90 || transform.rotation === 270;
  const drawW = isRotated90 ? zoomedRect.h : zoomedRect.w;
  const drawH = isRotated90 ? zoomedRect.w : zoomedRect.h;

  // Draw the image centered at the (now-transformed) origin
  ctx.drawImage(
    sourceImage,
    -drawW / 2,
    -drawH / 2,
    drawW,
    drawH,
  );

  ctx.restore();
}

// ─── Main Render Pipeline ────────────────────────────────────────────────────

/**
 * Renders the full composited result onto the provided canvas.
 *
 * Pipeline:
 * 1. Set canvas dimensions (if not already set)
 * 2. Clear canvas
 * 3. Draw background layer
 * 4. Draw foreground image with transforms
 *
 * This function is **pure/deterministic**: identical inputs always produce
 * the same pixel output. It performs zero network requests.
 *
 * @param canvas       - Target canvas element to draw on
 * @param sourceImage  - The user's uploaded image
 * @param targetWidth  - Output width in pixels
 * @param targetHeight - Output height in pixels
 * @param cropMode     - 'fill' (cover, may crop) or 'fit' (contain, may letterbox)
 * @param transform    - Zoom, position, rotation, flip state
 * @param background   - Background configuration (type, colors, blur, etc.)
 */
export function renderToCanvas(
  canvas: HTMLCanvasElement,
  sourceImage: CanvasImageSource,
  targetWidth: number,
  targetHeight: number,
  cropMode: CropMode,
  transform: TransformState,
  background: BackgroundConfig,
): void {
  // Validate dimensions
  const w = Math.max(MIN_DIMENSION, Math.round(targetWidth));
  const h = Math.max(MIN_DIMENSION, Math.round(targetHeight));

  // Set canvas size (this also clears it)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to acquire 2D rendering context from canvas');
  }

  // Ensure clean state
  ctx.clearRect(0, 0, w, h);

  // Get source dimensions
  const srcW = (sourceImage as HTMLImageElement).naturalWidth
    ?? (sourceImage as HTMLCanvasElement).width;
  const srcH = (sourceImage as HTMLImageElement).naturalHeight
    ?? (sourceImage as HTMLCanvasElement).height;

  if (srcW === 0 || srcH === 0) {
    throw new Error('Source image has zero dimensions — it may not have loaded yet');
  }

  // ── Layer 1: Background ──
  drawBackground(ctx, w, h, sourceImage, background);

  // ── Layer 2: Foreground ──
  drawForeground(ctx, sourceImage, srcW, srcH, w, h, cropMode, transform, background);
}

// ─── Working Bitmap (Preview) ────────────────────────────────────────────────

/**
 * Creates a downscaled copy of the source image for use in the live preview.
 *
 * The working bitmap's longest side is capped at `MAX_PREVIEW_SIZE` (1200 px).
 * If the source is already smaller, it is returned as-is (via a canvas copy).
 *
 * This avoids pushing full-resolution (e.g. 6000×4000) images through the
 * render pipeline on every mouse move or slider drag.
 *
 * @param sourceImage - The original full-res image element
 * @returns A downscaled HTMLCanvasElement suitable for preview rendering
 */
export function createWorkingBitmap(
  sourceImage: HTMLImageElement,
): HTMLCanvasElement {
  const srcW = sourceImage.naturalWidth;
  const srcH = sourceImage.naturalHeight;

  if (srcW === 0 || srcH === 0) {
    throw new Error('Cannot create working bitmap from an unloaded image');
  }

  const longest = Math.max(srcW, srcH);
  const scale = longest > MAX_PREVIEW_SIZE ? MAX_PREVIEW_SIZE / longest : 1;

  const outW = Math.round(srcW * scale);
  const outH = Math.round(srcH * scale);

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to create 2D context for working bitmap');
  }

  // Use high-quality downscaling
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sourceImage, 0, 0, outW, outH);

  return canvas;
}
