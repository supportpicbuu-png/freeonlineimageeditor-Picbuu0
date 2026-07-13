import { create } from 'zustand';
import type {
  AppState,
  TransformState,
  CropMode,
  BackgroundConfig,
  ExportSettings,
  ImageInfo,
  HistoryEntry,
} from '../types';
import {
  DEFAULT_TRANSFORM,
  DEFAULT_BACKGROUND,
  DEFAULT_EXPORT,
} from '../types';

/**
 * Maximum number of undo/redo history entries to retain.
 * This keeps memory bounded while providing ample undo depth.
 */
const MAX_HISTORY = 50;

/**
 * Creates a serializable history snapshot from current state.
 * Deliberately omits HTMLImageElement / File / customImage to keep
 * the history stack lightweight and JSON-safe.
 */
function createSnapshot(state: AppState): HistoryEntry {
  const { customImage: _ci, ...serializableBg } = state.background;
  return {
    transform: { ...state.transform },
    cropMode: state.cropMode,
    background: { ...serializableBg },
    selectedPlatformId: state.selectedPlatformId,
    selectedPresetId: state.selectedPresetId,
  };
}

/**
 * Applies a history snapshot back onto the store, restoring
 * only the fields that were captured.
 */
function applySnapshot(
  snapshot: HistoryEntry,
  currentBackground: BackgroundConfig,
): Partial<AppState> {
  return {
    transform: { ...snapshot.transform },
    cropMode: snapshot.cropMode,
    background: {
      ...snapshot.background,
      // Preserve the live customImage reference — it's not in the snapshot
      customImage: currentBackground.customImage,
    },
    selectedPlatformId: snapshot.selectedPlatformId,
    selectedPresetId: snapshot.selectedPresetId,
  };
}

export const useAppStore = create<AppState>()((set, get) => ({
  // ───── Image ─────
  imageInfo: null,
  setImageInfo: (info: ImageInfo | null) =>
    set({
      imageInfo: info,
      // Reset dependent state when image changes
      ...(info === null
        ? {
            transform: { ...DEFAULT_TRANSFORM },
            cropMode: 'fill' as CropMode,
            background: { ...DEFAULT_BACKGROUND },
            history: [],
            historyIndex: -1,
            uploadError: null,
          }
        : {
            transform: { ...DEFAULT_TRANSFORM },
            uploadError: null,
          }),
    }),

  // ───── Platform & Preset ─────
  selectedPlatformId: null,
  selectedPresetId: null,
  customWidth: 1080,
  customHeight: 1080,

  selectPlatform: (id: string | null) =>
    set({ selectedPlatformId: id, selectedPresetId: null }),

  selectPreset: (id: string | null) => set({ selectedPresetId: id }),

  setCustomWidth: (w: number) => set({ customWidth: Math.max(1, Math.round(w)) }),
  setCustomHeight: (h: number) => set({ customHeight: Math.max(1, Math.round(h)) }),

  // ───── Transform ─────
  transform: { ...DEFAULT_TRANSFORM },

  setTransform: (t: Partial<TransformState>) =>
    set((state) => ({
      transform: { ...state.transform, ...t },
    })),

  resetTransform: () => set({ transform: { ...DEFAULT_TRANSFORM } }),

  // ───── Crop Mode ─────
  cropMode: 'fill',
  setCropMode: (mode: CropMode) => set({ cropMode: mode }),

  // ───── Background ─────
  background: { ...DEFAULT_BACKGROUND },

  setBackground: (bg: Partial<BackgroundConfig>) =>
    set((state) => ({
      background: { ...state.background, ...bg },
    })),

  // ───── Export ─────
  exportSettings: { ...DEFAULT_EXPORT },

  setExportSettings: (s: Partial<ExportSettings>) =>
    set((state) => ({
      exportSettings: { ...state.exportSettings, ...s },
    })),

  // ───── Advanced Panel ─────
  advancedOpen: false,
  setAdvancedOpen: (open: boolean) => set({ advancedOpen: open }),

  // ───── History (Undo / Redo) ─────
  history: [] as HistoryEntry[],
  historyIndex: -1,

  pushHistory: () => {
    const state = get();
    // Don't push history if there's no image loaded
    if (!state.imageInfo) return;

    const snapshot = createSnapshot(state);
    // Discard any "future" entries beyond current index
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(snapshot);

    // Trim to MAX_HISTORY to prevent unbounded growth
    if (newHistory.length > MAX_HISTORY) {
      newHistory.shift();
    }

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const { history, historyIndex, background } = get();
    if (historyIndex <= 0) return;

    const prevIndex = historyIndex - 1;
    const snapshot = history[prevIndex];
    set({
      ...applySnapshot(snapshot, background),
      historyIndex: prevIndex,
    });
  },

  redo: () => {
    const { history, historyIndex, background } = get();
    if (historyIndex >= history.length - 1) return;

    const nextIndex = historyIndex + 1;
    const snapshot = history[nextIndex];
    set({
      ...applySnapshot(snapshot, background),
      historyIndex: nextIndex,
    });
  },

  // ───── Upload Error ─────
  uploadError: null,
  setUploadError: (err: string | null) => set({ uploadError: err }),

  // ───── Processing ─────
  isProcessing: false,
  setIsProcessing: (p: boolean) => set({ isProcessing: p }),
  processProgress: 0,
  setProcessProgress: (p: number) => set({ processProgress: p }),
}));
