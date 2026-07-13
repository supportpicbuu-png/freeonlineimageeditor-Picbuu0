/**
 * worker.ts — OffscreenCanvas Web Worker manager for Resizy.
 *
 * Provides a `CompositorWorker` class that:
 * 1. Feature-detects OffscreenCanvas support
 * 2. Spawns a Web Worker for heavy blur/composite ops when supported
 * 3. Falls back to synchronous main-thread rendering otherwise
 * 4. Manages the worker lifecycle (create, message, terminate)
 *
 * The actual worker script is inlined via a Blob URL to avoid separate
 * file bundling issues with Vite / various build tools.
 */

import type { TransformState, CropMode, BackgroundConfig } from '../types';
import { renderToCanvas } from './compositor';

// ─── Feature Detection ──────────────────────────────────────────────────────

/**
 * Returns true if the current environment supports OffscreenCanvas
 * with a 2D rendering context.
 */
export function supportsOffscreenCanvas(): boolean {
  try {
    if (typeof OffscreenCanvas === 'undefined') return false;
    const test = new OffscreenCanvas(1, 1);
    const ctx = test.getContext('2d');
    return ctx !== null;
  } catch {
    return false;
  }
}

// ─── Worker Message Types ────────────────────────────────────────────────────

/** Messages sent from main thread → worker. */
interface WorkerRenderMessage {
  type: 'render';
  id: number;
  imageBitmap: ImageBitmap;
  targetWidth: number;
  targetHeight: number;
  cropMode: CropMode;
  transform: TransformState;
  /** Serializable subset of BackgroundConfig (no HTMLImageElement). */
  background: SerializableBackgroundConfig;
}

interface WorkerInitMessage {
  type: 'init';
  canvas: OffscreenCanvas;
}

interface WorkerDestroyMessage {
  type: 'destroy';
}

export type WorkerInMessage = WorkerInitMessage | WorkerRenderMessage | WorkerDestroyMessage;

/** Messages sent from worker → main thread. */
interface WorkerResultMessage {
  type: 'result';
  id: number;
  bitmap: ImageBitmap;
}

interface WorkerErrorMessage {
  type: 'error';
  id: number;
  message: string;
}

interface WorkerReadyMessage {
  type: 'ready';
}

type WorkerOutMessage = WorkerResultMessage | WorkerErrorMessage | WorkerReadyMessage;

/** BackgroundConfig without the non-serializable HTMLImageElement fields. */
interface SerializableBackgroundConfig {
  type: BackgroundConfig['type'];
  solidColor: string;
  gradientColor1: string;
  gradientColor2: string;
  gradientDirection: BackgroundConfig['gradientDirection'];
  blurStrength: number;
  blurBrightness: number;
  blurContrast: number;
  blurSaturation: number;
  blurOpacity: number;
  customImageBitmap: ImageBitmap | null;
  customImageTransform: TransformState;
  foregroundShadow: boolean;
  foregroundRoundedCorners: number;
}

// ─── Inline Worker Script ────────────────────────────────────────────────────

/**
 * The worker script as a string. It's intentionally minimal — we inline only
 * the subset of compositor logic needed for blur operations.
 *
 * For complex composites, we transfer an ImageBitmap to the worker,
 * render onto an OffscreenCanvas, and transfer the result back.
 */
function getWorkerScript(): string {
  return `
    'use strict';

    let offscreen = null;

    self.onmessage = function(e) {
      const msg = e.data;

      if (msg.type === 'init') {
        offscreen = msg.canvas;
        self.postMessage({ type: 'ready' });
        return;
      }

      if (msg.type === 'destroy') {
        offscreen = null;
        self.close();
        return;
      }

      if (msg.type === 'render') {
        try {
          const { id, imageBitmap, targetWidth, targetHeight, cropMode, transform, background } = msg;

          // Create a temporary OffscreenCanvas for rendering
          const canvas = new OffscreenCanvas(targetWidth, targetHeight);
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            self.postMessage({ type: 'error', id, message: 'Failed to get 2D context' });
            return;
          }

          ctx.clearRect(0, 0, targetWidth, targetHeight);

          // ── Background Layer ──
          drawBackgroundInWorker(ctx, targetWidth, targetHeight, imageBitmap, background);

          // ── Foreground Layer ──
          drawForegroundInWorker(ctx, imageBitmap, targetWidth, targetHeight, cropMode, transform, background);

          // Transfer result back as ImageBitmap
          const resultBitmap = canvas.transferToImageBitmap();
          self.postMessage({ type: 'result', id, bitmap: resultBitmap }, [resultBitmap]);
        } catch (err) {
          self.postMessage({ type: 'error', id: msg.id, message: err.message || String(err) });
        }
        return;
      }
    };

    // ── Background rendering (worker-side) ──

    function drawBackgroundInWorker(ctx, w, h, sourceImage, bg) {
      switch (bg.type) {
        case 'transparent':
          ctx.clearRect(0, 0, w, h);
          break;
        case 'solid':
          ctx.fillStyle = bg.solidColor;
          ctx.fillRect(0, 0, w, h);
          break;
        case 'gradient':
          drawGradientInWorker(ctx, w, h, bg.gradientColor1, bg.gradientColor2, bg.gradientDirection);
          break;
        case 'blurred':
          drawBlurredInWorker(ctx, w, h, sourceImage, bg);
          break;
        case 'custom':
          if (bg.customImageBitmap) {
            drawCustomBgInWorker(ctx, w, h, bg.customImageBitmap, bg.customImageTransform);
          } else {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
          }
          break;
      }
    }

    function drawGradientInWorker(ctx, w, h, c1, c2, dir) {
      let grad;
      switch (dir) {
        case 'horizontal': grad = ctx.createLinearGradient(0, 0, w, 0); break;
        case 'vertical':   grad = ctx.createLinearGradient(0, 0, 0, h); break;
        case 'diagonal':   grad = ctx.createLinearGradient(0, 0, w, h); break;
        case 'radial':     grad = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, Math.max(w,h)/2); break;
        default:           grad = ctx.createLinearGradient(0, 0, 0, h); break;
      }
      grad.addColorStop(0, c1);
      grad.addColorStop(1, c2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    function computeCoverRect(srcW, srcH, dstW, dstH) {
      const srcAspect = srcW / srcH;
      const dstAspect = dstW / dstH;
      let dw, dh;
      if (srcAspect > dstAspect) { dh = dstH; dw = dstH * srcAspect; }
      else { dw = dstW; dh = dstW / srcAspect; }
      return { dx: (dstW - dw)/2, dy: (dstH - dh)/2, dw, dh };
    }

    function drawBlurredInWorker(ctx, w, h, sourceImage, bg) {
      const srcW = sourceImage.width;
      const srcH = sourceImage.height;
      if (!srcW || !srcH) return;

      const blurPx = (bg.blurStrength / 100) * 50;
      const pad = Math.ceil(blurPx * 2);
      const tmpW = w + pad * 2;
      const tmpH = h + pad * 2;

      const tmpCanvas = new OffscreenCanvas(tmpW, tmpH);
      const tmpCtx = tmpCanvas.getContext('2d');
      if (!tmpCtx) return;

      const cover = computeCoverRect(srcW, srcH, tmpW, tmpH);
      tmpCtx.drawImage(sourceImage, cover.dx, cover.dy, cover.dw, cover.dh);

      // Build filter string
      const parts = [];
      if (blurPx > 0) parts.push('blur(' + blurPx + 'px)');
      const brightness = 100 + bg.blurBrightness;
      if (brightness !== 100) parts.push('brightness(' + brightness + '%)');
      const contrast = 100 + bg.blurContrast;
      if (contrast !== 100) parts.push('contrast(' + contrast + '%)');
      const saturate = 100 + bg.blurSaturation * 2;
      if (saturate !== 100) parts.push('saturate(' + saturate + '%)');

      const filterStr = parts.join(' ');
      if (filterStr) {
        const tmpCanvas2 = new OffscreenCanvas(tmpW, tmpH);
        const tmpCtx2 = tmpCanvas2.getContext('2d');
        if (tmpCtx2) {
          tmpCtx2.filter = filterStr;
          tmpCtx2.drawImage(tmpCanvas, 0, 0);
          ctx.save();
          ctx.globalAlpha = bg.blurOpacity / 100;
          ctx.drawImage(tmpCanvas2, pad, pad, w, h, 0, 0, w, h);
          ctx.restore();
          return;
        }
      }

      ctx.save();
      ctx.globalAlpha = bg.blurOpacity / 100;
      ctx.drawImage(tmpCanvas, pad, pad, w, h, 0, 0, w, h);
      ctx.restore();
    }

    function drawCustomBgInWorker(ctx, w, h, bgImage, transform) {
      const imgW = bgImage.width;
      const imgH = bgImage.height;
      if (!imgW || !imgH) return;

      ctx.save();
      ctx.translate(w/2, h/2);
      if (transform.rotation) ctx.rotate(transform.rotation * Math.PI / 180);
      ctx.scale(transform.flipH ? -1 : 1, transform.flipV ? -1 : 1);
      ctx.scale(transform.zoom, transform.zoom);
      ctx.translate(transform.posX, transform.posY);

      const isRot90 = transform.rotation === 90 || transform.rotation === 270;
      const effW = isRot90 ? h : w;
      const effH = isRot90 ? w : h;
      const cover = computeCoverRect(imgW, imgH, effW, effH);

      ctx.drawImage(bgImage, cover.dx - effW/2, cover.dy - effH/2, cover.dw, cover.dh);
      ctx.restore();
    }

    // ── Foreground rendering (worker-side) ──

    function drawForegroundInWorker(ctx, sourceImage, srcW0, srcH0, tgtW, tgtH, cropMode, transform, bg) {
      const srcW = sourceImage.width;
      const srcH = sourceImage.height;

      const isRot90 = transform.rotation === 90 || transform.rotation === 270;
      const rotW = isRot90 ? srcH : srcW;
      const rotH = isRot90 ? srcW : srcH;

      let baseRect;
      if (cropMode === 'fill') {
        baseRect = computeFillRect(rotW, rotH, tgtW, tgtH);
      } else {
        baseRect = computeFitRect(rotW, rotH, tgtW, tgtH);
      }

      const zw = baseRect.w * transform.zoom;
      const zh = baseRect.h * transform.zoom;
      const zx = (tgtW - zw) / 2 + transform.posX;
      const zy = (tgtH - zh) / 2 + transform.posY;
      const zoomedRect = { x: zx, y: zy, w: zw, h: zh };

      // Shadow
      if (bg.foregroundShadow) {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 8;
        ctx.fillStyle = 'rgba(0, 0, 0, 1)';
        if (bg.foregroundRoundedCorners > 0) {
          roundedRectWorker(ctx, zoomedRect.x, zoomedRect.y, zoomedRect.w, zoomedRect.h, bg.foregroundRoundedCorners);
          ctx.fill();
        } else {
          ctx.fillRect(zoomedRect.x, zoomedRect.y, zoomedRect.w, zoomedRect.h);
        }
        ctx.restore();
      }

      ctx.save();

      if (bg.foregroundRoundedCorners > 0) {
        roundedRectWorker(ctx, zoomedRect.x, zoomedRect.y, zoomedRect.w, zoomedRect.h, bg.foregroundRoundedCorners);
        ctx.clip();
      }

      const cx = zoomedRect.x + zoomedRect.w / 2;
      const cy = zoomedRect.y + zoomedRect.h / 2;
      ctx.translate(cx, cy);

      if (transform.rotation) ctx.rotate(transform.rotation * Math.PI / 180);
      const scaleX = transform.flipH ? -1 : 1;
      const scaleY = transform.flipV ? -1 : 1;
      if (scaleX !== 1 || scaleY !== 1) ctx.scale(scaleX, scaleY);

      const drawW = isRot90 ? zoomedRect.h : zoomedRect.w;
      const drawH = isRot90 ? zoomedRect.w : zoomedRect.h;

      ctx.drawImage(sourceImage, -drawW/2, -drawH/2, drawW, drawH);
      ctx.restore();
    }

    function computeFillRect(srcW, srcH, tgtW, tgtH) {
      const srcA = srcW / srcH;
      const tgtA = tgtW / tgtH;
      let w, h;
      if (srcA > tgtA) { h = tgtH; w = tgtH * srcA; }
      else { w = tgtW; h = tgtW / srcA; }
      return { x: (tgtW - w)/2, y: (tgtH - h)/2, w, h };
    }

    function computeFitRect(srcW, srcH, tgtW, tgtH) {
      const srcA = srcW / srcH;
      const tgtA = tgtW / tgtH;
      let w, h;
      if (srcA > tgtA) { w = tgtW; h = tgtW / srcA; }
      else { h = tgtH; w = tgtH * srcA; }
      return { x: (tgtW - w)/2, y: (tgtH - h)/2, w, h };
    }

    function roundedRectWorker(ctx, x, y, w, h, r) {
      const radius = Math.min(r, w/2, h/2);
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
  `;
}

// ─── CompositorWorker Class ──────────────────────────────────────────────────

/**
 * Manages a Web Worker for offloading heavy composite/blur operations.
 *
 * Usage:
 * ```ts
 * const cw = new CompositorWorker();
 * await cw.init();
 *
 * const bitmap = await cw.render(image, 1080, 1080, 'fit', transform, background);
 * ctx.drawImage(bitmap, 0, 0);
 * bitmap.close();
 *
 * cw.terminate();
 * ```
 */
export class CompositorWorker {
  private worker: Worker | null = null;
  private workerUrl: string | null = null;
  private isReady = false;
  private messageId = 0;
  private pendingRequests = new Map<number, {
    resolve: (bitmap: ImageBitmap) => void;
    reject: (error: Error) => void;
  }>();

  /** Whether the worker is using OffscreenCanvas (true) or main-thread fallback (false). */
  public readonly useWorker: boolean;

  constructor() {
    this.useWorker = supportsOffscreenCanvas();
  }

  /**
   * Initialises the worker. Must be called before `render()`.
   * Safe to call multiple times — subsequent calls are no-ops.
   */
  async init(): Promise<void> {
    if (this.isReady) return;

    if (!this.useWorker) {
      // No OffscreenCanvas support — we'll use synchronous fallback
      this.isReady = true;
      return;
    }

    return new Promise<void>((resolve, reject) => {
      try {
        const blob = new Blob([getWorkerScript()], { type: 'application/javascript' });
        this.workerUrl = URL.createObjectURL(blob);
        this.worker = new Worker(this.workerUrl);

        const timeoutId = setTimeout(() => {
          reject(new Error('CompositorWorker init timed out after 5 seconds'));
        }, 5000);

        this.worker.onmessage = (e: MessageEvent<WorkerOutMessage>) => {
          const msg = e.data;

          if (msg.type === 'ready') {
            clearTimeout(timeoutId);
            this.isReady = true;
            // Replace onmessage with the production handler
            this.worker!.onmessage = this.handleWorkerMessage.bind(this);
            resolve();
            return;
          }

          // In case a result arrives before 'ready' is processed
          this.handleWorkerMessage(e);
        };

        this.worker.onerror = (err) => {
          clearTimeout(timeoutId);
          console.error('[CompositorWorker] Worker error:', err);
          reject(new Error(`Worker failed to initialize: ${err.message}`));
        };

        // Send init (no OffscreenCanvas transfer needed — worker creates its own)
        this.worker.postMessage({ type: 'init' } satisfies Omit<WorkerInitMessage, 'canvas'>);
      } catch (err) {
        reject(new Error(
          `Failed to create CompositorWorker: ${err instanceof Error ? err.message : String(err)}`,
        ));
      }
    });
  }

  /**
   * Handles messages from the worker.
   */
  private handleWorkerMessage(e: MessageEvent<WorkerOutMessage>): void {
    const msg = e.data;

    if (msg.type === 'result') {
      const pending = this.pendingRequests.get(msg.id);
      if (pending) {
        this.pendingRequests.delete(msg.id);
        pending.resolve(msg.bitmap);
      }
      return;
    }

    if (msg.type === 'error') {
      const pending = this.pendingRequests.get(msg.id);
      if (pending) {
        this.pendingRequests.delete(msg.id);
        pending.reject(new Error(`Worker render error: ${msg.message}`));
      }
      return;
    }
  }

  /**
   * Renders the composite and returns an ImageBitmap.
   *
   * If OffscreenCanvas is supported, the work is done in the Web Worker.
   * Otherwise, falls back to synchronous main-thread rendering and
   * returns an ImageBitmap created from a temporary canvas.
   *
   * @param sourceImage  - The user's image (HTMLImageElement or HTMLCanvasElement)
   * @param targetWidth  - Output width
   * @param targetHeight - Output height
   * @param cropMode     - 'fill' | 'fit'
   * @param transform    - Transform state
   * @param background   - Background configuration
   * @returns Promise resolving to an ImageBitmap of the composited result
   */
  async render(
    sourceImage: HTMLImageElement | HTMLCanvasElement,
    targetWidth: number,
    targetHeight: number,
    cropMode: CropMode,
    transform: TransformState,
    background: BackgroundConfig,
  ): Promise<ImageBitmap> {
    if (!this.isReady) {
      throw new Error('CompositorWorker not initialized. Call init() first.');
    }

    // ── Synchronous fallback ──
    if (!this.useWorker || !this.worker) {
      return this.renderSync(sourceImage, targetWidth, targetHeight, cropMode, transform, background);
    }

    // ── Worker path ──
    const id = ++this.messageId;

    // Create ImageBitmap from the source (transferable)
    const imageBitmap = await createImageBitmap(sourceImage);

    // Create a serializable background config
    const serializableBg = await serializeBackgroundConfig(background);

    return new Promise<ImageBitmap>((resolve, reject) => {
      this.pendingRequests.set(id, { resolve, reject });

      const transferables: Transferable[] = [imageBitmap];
      if (serializableBg.customImageBitmap) {
        transferables.push(serializableBg.customImageBitmap);
      }

      const msg: WorkerRenderMessage = {
        type: 'render',
        id,
        imageBitmap,
        targetWidth,
        targetHeight,
        cropMode,
        transform,
        background: serializableBg,
      };

      this.worker!.postMessage(msg, transferables);
    });
  }

  /**
   * Synchronous fallback: renders on the main thread using a temporary canvas.
   */
  private async renderSync(
    sourceImage: HTMLImageElement | HTMLCanvasElement,
    targetWidth: number,
    targetHeight: number,
    cropMode: CropMode,
    transform: TransformState,
    background: BackgroundConfig,
  ): Promise<ImageBitmap> {
    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    renderToCanvas(canvas, sourceImage, targetWidth, targetHeight, cropMode, transform, background);

    return createImageBitmap(canvas);
  }

  /**
   * Cancels all pending requests and terminates the worker.
   * After calling this, the instance cannot be reused.
   */
  terminate(): void {
    // Reject all pending requests
    for (const [id, pending] of this.pendingRequests) {
      pending.reject(new Error('CompositorWorker terminated'));
      this.pendingRequests.delete(id);
    }

    if (this.worker) {
      this.worker.postMessage({ type: 'destroy' } satisfies WorkerDestroyMessage);
      this.worker.terminate();
      this.worker = null;
    }

    if (this.workerUrl) {
      URL.revokeObjectURL(this.workerUrl);
      this.workerUrl = null;
    }

    this.isReady = false;
  }

  /**
   * Returns true if the worker has been initialised and is ready for rendering.
   */
  get ready(): boolean {
    return this.isReady;
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Converts a BackgroundConfig into a serializable form suitable for
 * postMessage transfer to the worker.
 */
async function serializeBackgroundConfig(
  bg: BackgroundConfig,
): Promise<SerializableBackgroundConfig> {
  let customImageBitmap: ImageBitmap | null = null;

  if (bg.customImage) {
    try {
      customImageBitmap = await createImageBitmap(bg.customImage);
    } catch {
      // If the custom image can't be converted, we'll skip it
      console.warn('[CompositorWorker] Failed to create ImageBitmap from custom background image');
    }
  }

  return {
    type: bg.type,
    solidColor: bg.solidColor,
    gradientColor1: bg.gradientColor1,
    gradientColor2: bg.gradientColor2,
    gradientDirection: bg.gradientDirection,
    blurStrength: bg.blurStrength,
    blurBrightness: bg.blurBrightness,
    blurContrast: bg.blurContrast,
    blurSaturation: bg.blurSaturation,
    blurOpacity: bg.blurOpacity,
    customImageBitmap,
    customImageTransform: bg.customImageTransform,
    foregroundShadow: bg.foregroundShadow,
    foregroundRoundedCorners: bg.foregroundRoundedCorners,
  };
}
