/**
 * export.ts — Export / download logic for the Resizy compositor.
 *
 * All operations are local-only. Zero network requests ever.
 * Uses canvas.toBlob → URL.createObjectURL → anchor click for downloads.
 */

import type { ExportFormat } from '../types';

// ─── MIME Type Helpers ───────────────────────────────────────────────────────

const FORMAT_TO_MIME: Record<ExportFormat, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

const FORMAT_TO_EXT: Record<ExportFormat, string> = {
  jpg: '.jpg',
  png: '.png',
  webp: '.webp',
};

/**
 * Normalises quality from 10‑100 user range to 0.0‑1.0 canvas API range.
 */
function normalizeQuality(quality: number): number {
  return Math.max(0, Math.min(1, quality / 100));
}

// ─── Export Image ────────────────────────────────────────────────────────────

/**
 * Converts a canvas to a Blob in the specified format and quality.
 *
 * @param canvas  - The source canvas element
 * @param format  - 'jpg' | 'png' | 'webp'
 * @param quality - 10‑100 (only affects jpg and webp; png ignores it)
 * @returns A promise that resolves to the image Blob
 * @throws  If the browser fails to produce a blob
 */
export function exportImage(
  canvas: HTMLCanvasElement,
  format: ExportFormat,
  quality: number,
): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    const mime = FORMAT_TO_MIME[format];
    if (!mime) {
      reject(new Error(`Unsupported export format: ${format}`));
      return;
    }

    const q = format === 'png' ? undefined : normalizeQuality(quality);

    try {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error(
              `Failed to export canvas as ${format}. ` +
              `The browser returned a null blob. Canvas size: ${canvas.width}×${canvas.height}`,
            ));
          }
        },
        mime,
        q,
      );
    } catch (err) {
      reject(new Error(
        `Canvas export failed: ${err instanceof Error ? err.message : String(err)}`,
      ));
    }
  });
}

// ─── Download Blob ───────────────────────────────────────────────────────────

/**
 * Triggers a browser file download for the given Blob.
 * Uses a temporary anchor element + object URL pattern.
 *
 * @param blob     - The file data to download
 * @param filename - Suggested filename including extension
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';

  document.body.appendChild(anchor);
  anchor.click();

  // Clean up after a short delay to ensure the download has started
  requestAnimationFrame(() => {
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  });
}

// ─── Estimate File Size ──────────────────────────────────────────────────────

/**
 * Returns an estimated file size in bytes for the given canvas, format, and
 * quality, without actually initiating a download.
 *
 * Internally calls `exportImage` and measures the resulting Blob.size.
 * This is an approximation — actual file size may vary slightly between
 * browser implementations.
 *
 * @param canvas  - The source canvas element
 * @param format  - 'jpg' | 'png' | 'webp'
 * @param quality - 10‑100
 * @returns Promise resolving to estimated size in bytes
 */
export async function estimateFileSize(
  canvas: HTMLCanvasElement,
  format: ExportFormat,
  quality: number,
): Promise<number> {
  const blob = await exportImage(canvas, format, quality);
  return blob.size;
}

// ─── Generate Filename ───────────────────────────────────────────────────────

/**
 * Generates a descriptive filename for the exported image.
 *
 * Pattern: `resizy_{platform}_{preset}_{timestamp}.{ext}`
 *
 * @param platformId - Platform identifier (e.g. "instagram", "twitter"), or null
 * @param presetId   - Preset identifier (e.g. "post", "story"), or null
 * @param format     - Export format
 * @returns A sanitized filename string
 */
export function generateFilename(
  platformId: string | null,
  presetId: string | null,
  format: ExportFormat,
): string {
  const parts: string[] = ['resizy'];

  if (platformId) {
    parts.push(sanitizeSegment(platformId));
  }

  if (presetId) {
    parts.push(sanitizeSegment(presetId));
  }

  // Compact timestamp: YYYYMMDD_HHmmss
  const now = new Date();
  const ts = [
    now.getFullYear(),
    pad2(now.getMonth() + 1),
    pad2(now.getDate()),
    '_',
    pad2(now.getHours()),
    pad2(now.getMinutes()),
    pad2(now.getSeconds()),
  ].join('');

  parts.push(ts);

  const ext = FORMAT_TO_EXT[format] ?? '.png';
  return parts.join('_') + ext;
}

// ─── Internal Helpers ────────────────────────────────────────────────────────

/**
 * Sanitises a string segment for use in a filename.
 * Replaces non-alphanumeric characters with hyphens and lowercases.
 */
function sanitizeSegment(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Zero-pads a number to 2 digits.
 */
function pad2(n: number): string {
  return n.toString().padStart(2, '0');
}
