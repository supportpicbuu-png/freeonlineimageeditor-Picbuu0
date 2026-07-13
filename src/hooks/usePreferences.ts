import { useEffect, useRef } from 'react';
import { useAppStore } from '../store/appStore';
import type { ExportFormat } from '../types';

// ── LocalStorage keys (prefixed to avoid collisions) ──

const KEY_PLATFORM = 'resizy_lastPlatform';
const KEY_PRESET = 'resizy_lastPreset';
const KEY_FORMAT = 'resizy_lastFormat';
const KEY_QUALITY = 'resizy_lastQuality';

// ── Helpers ──

/**
 * Safely read a string from localStorage.
 */
function readString(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    // localStorage may be unavailable (private browsing, storage full, etc.)
    return null;
  }
}

/**
 * Safely read a number from localStorage.
 */
function readNumber(key: string): number | null {
  const raw = readString(key);
  if (raw === null) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

/**
 * Safely write a value to localStorage.
 */
function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Silently ignore — quota exceeded, etc.
  }
}

/**
 * Validates that a string is a valid ExportFormat.
 */
function isValidFormat(s: string | null): s is ExportFormat {
  return s === 'jpg' || s === 'png' || s === 'webp';
}

/**
 * Hook that persists and restores lightweight UI preferences.
 *
 * **Stored in `localStorage`:**
 * - `resizy_lastPlatform` — last selected platform ID
 * - `resizy_lastPreset`   — last selected preset ID
 * - `resizy_lastFormat`   — last export format (jpg/png/webp)
 * - `resizy_lastQuality`  — last export quality (10–100)
 *
 * **NEVER stored:** image data, transform state, background config,
 * or any non-serializable / large data.
 *
 * Usage:
 * ```tsx
 * usePreferences(); // call once at top-level component
 * ```
 */
export function usePreferences() {
  const selectPlatform = useAppStore((s) => s.selectPlatform);
  const selectPreset = useAppStore((s) => s.selectPreset);
  const setExportSettings = useAppStore((s) => s.setExportSettings);

  // Track whether we've done the initial restore (to avoid overwriting
  // store defaults before mount is complete).
  const hasRestored = useRef(false);

  // Subscribe to live values for the "write on change" effect
  const selectedPlatformId = useAppStore((s) => s.selectedPlatformId);
  const selectedPresetId = useAppStore((s) => s.selectedPresetId);
  const exportFormat = useAppStore((s) => s.exportSettings.format);
  const exportQuality = useAppStore((s) => s.exportSettings.quality);

  // ── Restore from localStorage on mount ──

  useEffect(() => {
    const savedPlatform = readString(KEY_PLATFORM);
    const savedPreset = readString(KEY_PRESET);
    const savedFormat = readString(KEY_FORMAT);
    const savedQuality = readNumber(KEY_QUALITY);

    if (savedPlatform) {
      selectPlatform(savedPlatform);
      // Preset is platform-dependent, only restore if platform was saved
      if (savedPreset) {
        selectPreset(savedPreset);
      }
    } else {
      // Default to Instagram Square if no preference is saved
      selectPlatform('instagram');
      selectPreset('ig_square');
    }

    if (isValidFormat(savedFormat)) {
      setExportSettings({ format: savedFormat });
    }

    if (savedQuality !== null && savedQuality >= 10 && savedQuality <= 100) {
      setExportSettings({ quality: savedQuality });
    }

    hasRestored.current = true;
    // Run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Persist to localStorage on change ──

  useEffect(() => {
    // Don't write during the initial restore pass
    if (!hasRestored.current) return;

    if (selectedPlatformId) {
      write(KEY_PLATFORM, selectedPlatformId);
    } else {
      try { localStorage.removeItem(KEY_PLATFORM); } catch { /* noop */ }
    }
  }, [selectedPlatformId]);

  useEffect(() => {
    if (!hasRestored.current) return;

    if (selectedPresetId) {
      write(KEY_PRESET, selectedPresetId);
    } else {
      try { localStorage.removeItem(KEY_PRESET); } catch { /* noop */ }
    }
  }, [selectedPresetId]);

  useEffect(() => {
    if (!hasRestored.current) return;
    write(KEY_FORMAT, exportFormat);
  }, [exportFormat]);

  useEffect(() => {
    if (!hasRestored.current) return;
    write(KEY_QUALITY, String(exportQuality));
  }, [exportQuality]);
}
