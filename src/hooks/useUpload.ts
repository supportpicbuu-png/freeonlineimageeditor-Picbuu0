import { useCallback } from 'react';
import { useAppStore } from '../store/appStore';
import type { ImageInfo } from '../types';

/** MIME types we accept for image upload. */
const ACCEPTED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

/** File extensions we accept (fallback when MIME is missing/generic). */
const ACCEPTED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp']);

/** 100 MB in bytes. */
const MAX_FILE_SIZE = 100 * 1024 * 1024;

/**
 * Extracts the lowercase file extension from a filename.
 */
function getExtension(filename: string): string {
  const parts = filename.split('.');
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
}

/**
 * Determines the display format string from a MIME type.
 */
function formatFromMime(mime: string): string {
  switch (mime) {
    case 'image/jpeg':
      return 'JPEG';
    case 'image/png':
      return 'PNG';
    case 'image/webp':
      return 'WebP';
    default:
      return mime;
  }
}

/**
 * Validates a file for type and size.
 * Returns an error message string if invalid, or `null` if valid.
 */
function validateFile(file: File): string | null {
  const ext = getExtension(file.name);
  const typeOk = ACCEPTED_TYPES.has(file.type) || ACCEPTED_EXTENSIONS.has(ext);

  if (!typeOk) {
    return "This file type isn't supported. Please upload a JPG, PNG, or WebP image.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return 'Maximum upload size is 100 MB.';
  }

  return null;
}

/**
 * Loads a File into an HTMLImageElement.
 * Rejects if the image cannot be decoded (corrupt / truncated).
 */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      // Don't revoke yet — the element is used for canvas rendering.
      // The URL will be revoked when a new image replaces it.
      resolve(img);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('corrupt'));
    };

    img.src = url;
  });
}

/**
 * Hook that provides image upload handling with validation.
 *
 * Usage:
 * ```tsx
 * const { handleFiles, handleDrop, handlePaste } = useUpload();
 * ```
 */
export function useUpload() {
  const setImageInfo = useAppStore((s) => s.setImageInfo);
  const setUploadError = useAppStore((s) => s.setUploadError);
  const pushHistory = useAppStore((s) => s.pushHistory);

  /**
   * Core handler — validates files and loads the first valid image.
   * Only processes the first file (single-image app).
   */
  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      if (!files || files.length === 0) return;

      const file = files[0];
      const error = validateFile(file);

      if (error) {
        setUploadError(error);
        return;
      }

      try {
        const element = await loadImage(file);

        // Determine format from MIME or extension fallback
        const format = file.type
          ? formatFromMime(file.type)
          : getExtension(file.name).toUpperCase();

        const info: ImageInfo = {
          file,
          element,
          width: element.naturalWidth,
          height: element.naturalHeight,
          size: file.size,
          format,
          name: file.name,
        };

        setUploadError(null);
        setImageInfo(info);

        // Push initial history entry after image load
        // (needs a microtask so the store is updated first)
        queueMicrotask(() => {
          pushHistory();
        });
      } catch {
        setUploadError('This image appears to be corrupted or cannot be read.');
      }
    },
    [setImageInfo, setUploadError, pushHistory],
  );

  /**
   * Drop event handler.  Attach to a drop zone's `onDrop`.
   */
  const handleDrop = useCallback(
    (e: DragEvent | React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const dt = e.dataTransfer;
      if (!dt?.files?.length) return;

      handleFiles(dt.files);
    },
    [handleFiles],
  );

  /**
   * Paste event handler (Ctrl+V).  Attach to window or a specific element.
   */
  const handlePaste = useCallback(
    (e: ClipboardEvent | React.ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (const item of Array.from(items)) {
        if (item.kind === 'file') {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            handleFiles([file] as unknown as FileList);
            return;
          }
        }
      }
    },
    [handleFiles],
  );

  /**
   * Prevent default on dragover to allow dropping.
   */
  const handleDragOver = useCallback((e: DragEvent | React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  return {
    handleFiles,
    handleDrop,
    handlePaste,
    handleDragOver,
  } as const;
}
