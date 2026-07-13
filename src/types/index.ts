// ===== Platform & Preset Types =====
export interface Preset {
  id: string;
  name: string;
  width: number;
  height: number;
}

export interface Platform {
  id: string;
  name: string;
  icon: string; // SVG string
  presets: Preset[];
}

// ===== Transform Types =====
export interface TransformState {
  zoom: number; // 0.5 to 3.0
  posX: number; // px offset
  posY: number; // px offset
  rotation: number; // 0, 90, 180, 270
  flipH: boolean;
  flipV: boolean;
}

export const DEFAULT_TRANSFORM: TransformState = {
  zoom: 1,
  posX: 0,
  posY: 0,
  rotation: 0,
  flipH: false,
  flipV: false,
};

// ===== Crop Mode =====
export type CropMode = 'fill' | 'fit';

// ===== Background Types =====
export type BackgroundType = 'transparent' | 'solid' | 'gradient' | 'blurred' | 'custom';

export type GradientDirection = 'horizontal' | 'vertical' | 'diagonal' | 'radial';

export interface BackgroundConfig {
  type: BackgroundType;
  solidColor: string;
  gradientColor1: string;
  gradientColor2: string;
  gradientDirection: GradientDirection;
  blurStrength: number; // 0-100
  blurBrightness: number; // -50 to 50
  blurContrast: number; // -50 to 50
  blurSaturation: number; // -50 to 50
  blurOpacity: number; // 0-100
  customImage: HTMLImageElement | null;
  customImageTransform: TransformState;
  foregroundShadow: boolean;
  foregroundRoundedCorners: number; // px
}

export const DEFAULT_BACKGROUND: BackgroundConfig = {
  type: 'solid',
  solidColor: '#ffffff',
  gradientColor1: '#ff2e93',
  gradientColor2: '#ffd400',
  gradientDirection: 'vertical',
  blurStrength: 40,
  blurBrightness: 0,
  blurContrast: 0,
  blurSaturation: 0,
  blurOpacity: 100,
  customImage: null,
  customImageTransform: { zoom: 1, posX: 0, posY: 0, rotation: 0, flipH: false, flipV: false },
  foregroundShadow: false,
  foregroundRoundedCorners: 0,
};

// ===== Export Types =====
export type ExportFormat = 'jpg' | 'png' | 'webp';

export interface ExportSettings {
  format: ExportFormat;
  quality: number; // 10-100
  filename: string;
}

export const DEFAULT_EXPORT: ExportSettings = {
  format: 'jpg',
  quality: 90,
  filename: '',
};

// ===== Image Info =====
export interface ImageInfo {
  file: File;
  element: HTMLImageElement;
  width: number;
  height: number;
  size: number;
  format: string;
  name: string;
}

// ===== History =====
export interface HistoryEntry {
  transform: TransformState;
  cropMode: CropMode;
  background: Omit<BackgroundConfig, 'customImage'>;
  selectedPlatformId: string | null;
  selectedPresetId: string | null;
}

// ===== App State =====
export interface AppState {
  // Image
  imageInfo: ImageInfo | null;
  setImageInfo: (info: ImageInfo | null) => void;

  // Platform & Preset
  selectedPlatformId: string | null;
  selectedPresetId: string | null;
  customWidth: number;
  customHeight: number;
  selectPlatform: (id: string | null) => void;
  selectPreset: (id: string | null) => void;
  setCustomWidth: (w: number) => void;
  setCustomHeight: (h: number) => void;

  // Transform
  transform: TransformState;
  setTransform: (t: Partial<TransformState>) => void;
  resetTransform: () => void;

  // Crop Mode
  cropMode: CropMode;
  setCropMode: (mode: CropMode) => void;

  // Background
  background: BackgroundConfig;
  setBackground: (bg: Partial<BackgroundConfig>) => void;

  // Export
  exportSettings: ExportSettings;
  setExportSettings: (s: Partial<ExportSettings>) => void;

  // Advanced panel
  advancedOpen: boolean;
  setAdvancedOpen: (open: boolean) => void;

  // History (undo/redo)
  history: HistoryEntry[];
  historyIndex: number;
  pushHistory: () => void;
  undo: () => void;
  redo: () => void;

  // Upload error
  uploadError: string | null;
  setUploadError: (err: string | null) => void;

  // Processing
  isProcessing: boolean;
  setIsProcessing: (p: boolean) => void;
  processProgress: number;
  setProcessProgress: (p: number) => void;
}
