import type { Platform, Preset } from '../types';

// ===== SVG Icon Strings for Platforms =====
const ICONS = {
  instagram: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="2" width="18" height="18" rx="6" stroke="white" stroke-width="1.8"/><circle cx="11" cy="11" r="5" stroke="white" stroke-width="1.8"/><circle cx="16.5" cy="5.5" r="1.3" fill="white"/></svg>`,
  facebook: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="white" stroke-width="1.8"/><path d="M9.6 4.5H8.4C7.3 4.5 6.6 5.2 6.6 6.2V7.6H5.4V9.4H6.6V13H8.6V9.4H9.9L10.2 7.6H8.6V6.4C8.6 6 8.8 5.8 9.2 5.8H10.2V4.5Z" fill="white"/></svg>`,
  youtube: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1 L16 6V17H2V6Z" stroke="white" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 9.5 L9 7.5 L11 9.5 M9 7.5V13" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  linkedin: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="1" y="1" width="16" height="16" rx="3" stroke="white" stroke-width="1.8"/><circle cx="5.2" cy="5.5" r="1.1" fill="white"/><path d="M5.2 8.4V13.5" stroke="white" stroke-width="1.8" stroke-linecap="round"/><path d="M9 13.5V10.3C9 9 9.8 8.2 10.9 8.2C12 8.2 12.7 9 12.7 10.3V13.5" stroke="white" stroke-width="1.8" stroke-linecap="round"/><path d="M9 8.4V13.5" stroke="white" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  tiktok: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M12 2C12.4 3.8 13.7 5 15.5 5.2V7.5C14.1 7.5 12.9 7 12 6.2V11.8C12 14.1 10.1 16 7.7 16C5.3 16 3.4 14.1 3.4 11.8C3.4 9.5 5.3 7.6 7.7 7.6C7.9 7.6 8.1 7.6 8.3 7.7V10.1C8.1 10 7.9 10 7.7 10C6.6 10 5.7 10.8 5.7 11.9C5.7 13 6.6 13.8 7.7 13.8C8.8 13.8 9.7 13 9.7 11.9V2H12Z" stroke="white" stroke-width="1.2" fill="white"/></svg>`,
  pinterest: `<svg width="16" height="18" viewBox="0 0 16 18" fill="none"><path d="M8 1C4.7 1 2 3.7 2 7C2 11.5 8 17 8 17S14 11.5 14 7C14 3.7 11.3 1 8 1Z" stroke="white" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8" cy="7" r="2.3" stroke="white" stroke-width="1.8"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 2L16 16M16 2L2 16" stroke="white" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  whatsapp: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1C4.6 1 1 4.6 1 9C1 10.8 1.6 12.4 2.5 13.8L1.5 17L4.8 16C6.1 16.7 7.5 17 9 17C13.4 17 17 13.4 17 9C17 4.6 13.4 1 9 1Z" stroke="white" stroke-width="1.6"/><path d="M6 7.5C6 7.5 6.8 6 7.5 6C8.2 6 8.5 7 8.5 7L9.5 7C9.5 7 9.8 6 10.5 6C11.2 6 12 7.5 12 7.5C12 7.5 12.5 9 11 10.5L9 12.5L7 10.5C5.5 9 6 7.5 6 7.5Z" fill="white"/></svg>`,
  discord: `<svg width="20" height="16" viewBox="0 0 20 16" fill="none"><path d="M4 4.5C7.5 3.2 12.5 3.2 16 4.5L17.5 12C15.5 13.3 13.8 14 12.5 12.5L11.7 11.3C10.6 11.6 9.4 11.6 8.3 11.3L7.5 12.5C6.2 14 4.5 13.3 2.5 12L4 4.5Z" stroke="white" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7" cy="8.3" r="1" fill="white"/><circle cx="13" cy="8.3" r="1" fill="white"/></svg>`,
  threads: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M12.5 8.5C12.3 7.2 11.4 6.2 10 6C8.2 5.8 7 7 7 9C7 11 8.2 12.2 10 12C11.2 11.9 12 11.2 12.5 10.2" stroke="white" stroke-width="1.8" stroke-linecap="round"/><circle cx="9" cy="9" r="7" stroke="white" stroke-width="1.8"/></svg>`,
  snapchat: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2C6.5 2 5 3.5 5 6V7.5C4.2 7.3 3.5 7.8 3.5 8.5C3.5 9.2 4.2 9.7 5 9.5C4.8 11 4 12.5 2.5 13.5C3.5 14 5 14.5 6.5 14C7 15 8 16 9 16C10 16 11 15 11.5 14C13 14.5 14.5 14 15.5 13.5C14 12.5 13.2 11 13 9.5C13.8 9.7 14.5 9.2 14.5 8.5C14.5 7.8 13.8 7.3 13 7.5V6C13 3.5 11.5 2 9 2Z" stroke="white" stroke-width="1.4" fill="white" fill-opacity="0.3"/></svg>`,
  custom: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="white" stroke-width="1.8" stroke-dasharray="3 2"/><path d="M6 9H12M9 6V12" stroke="white" stroke-width="1.8" stroke-linecap="round"/></svg>`,
};

// ===== THE SINGLE SOURCE OF TRUTH FOR ALL PLATFORM PRESETS =====
export const PLATFORMS: Platform[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: ICONS.instagram,
    presets: [
      { id: 'ig-square', name: 'Square', width: 1080, height: 1080 },
      { id: 'ig-portrait', name: 'Portrait', width: 1080, height: 1350 },
      { id: 'ig-landscape', name: 'Landscape', width: 1080, height: 566 },
      { id: 'ig-story', name: 'Story', width: 1080, height: 1920 },
      { id: 'ig-reel', name: 'Reel Cover', width: 1080, height: 1920 },
      { id: 'ig-profile', name: 'Profile', width: 320, height: 320 },
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: ICONS.facebook,
    presets: [
      { id: 'fb-cover', name: 'Cover', width: 851, height: 315 },
      { id: 'fb-profile', name: 'Profile', width: 320, height: 320 },
      { id: 'fb-post', name: 'Post', width: 1200, height: 630 },
      { id: 'fb-story', name: 'Story', width: 1080, height: 1920 },
      { id: 'fb-event', name: 'Event Cover', width: 1920, height: 1005 },
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: ICONS.youtube,
    presets: [
      { id: 'yt-thumb', name: 'Thumbnail', width: 1280, height: 720 },
      { id: 'yt-banner', name: 'Banner', width: 2560, height: 1440 },
      { id: 'yt-profile', name: 'Profile', width: 800, height: 800 },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: ICONS.linkedin,
    presets: [
      { id: 'li-banner', name: 'Banner', width: 1584, height: 396 },
      { id: 'li-profile', name: 'Profile', width: 400, height: 400 },
      { id: 'li-post', name: 'Post', width: 1200, height: 627 },
      { id: 'li-company', name: 'Company Cover', width: 1128, height: 191 },
    ],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: ICONS.tiktok,
    presets: [
      { id: 'tt-profile', name: 'Profile', width: 200, height: 200 },
      { id: 'tt-video', name: 'Video Cover', width: 1080, height: 1920 },
    ],
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    icon: ICONS.pinterest,
    presets: [
      { id: 'pin-pin', name: 'Pin', width: 1000, height: 1500 },
      { id: 'pin-profile', name: 'Profile', width: 600, height: 600 },
    ],
  },
  {
    id: 'x',
    name: 'X',
    icon: ICONS.x,
    presets: [
      { id: 'x-header', name: 'Header', width: 1500, height: 500 },
      { id: 'x-profile', name: 'Profile', width: 400, height: 400 },
      { id: 'x-post', name: 'Post', width: 1600, height: 900 },
    ],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    icon: ICONS.whatsapp,
    presets: [
      { id: 'wa-profile', name: 'Profile', width: 640, height: 640 },
      { id: 'wa-status', name: 'Status', width: 1080, height: 1920 },
    ],
  },
  {
    id: 'discord',
    name: 'Discord',
    icon: ICONS.discord,
    presets: [
      { id: 'dc-profile', name: 'Profile', width: 512, height: 512 },
      { id: 'dc-banner', name: 'Banner', width: 960, height: 540 },
    ],
  },
  {
    id: 'threads',
    name: 'Threads',
    icon: ICONS.threads,
    presets: [
      { id: 'th-profile', name: 'Profile', width: 320, height: 320 },
    ],
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    icon: ICONS.snapchat,
    presets: [
      { id: 'sc-story', name: 'Story', width: 1080, height: 1920 },
      { id: 'sc-profile', name: 'Profile', width: 320, height: 320 },
    ],
  },
  {
    id: 'custom',
    name: 'Custom',
    icon: ICONS.custom,
    presets: [
      { id: 'custom-size', name: 'Custom Size', width: 1080, height: 1080 },
    ],
  },
];

// Helper: get platform by ID
export function getPlatformById(id: string): Platform | undefined {
  return PLATFORMS.find(p => p.id === id);
}

// Helper: get preset by ID across all platforms
export function getPresetById(presetId: string): Preset | undefined {
  for (const platform of PLATFORMS) {
    const preset = platform.presets.find(p => p.id === presetId);
    if (preset) return preset;
  }
  return undefined;
}

// Helper: get the target dimensions for current selection
export function getTargetDimensions(
  presetId: string | null,
  customWidth: number,
  customHeight: number,
): { width: number; height: number } {
  if (presetId === 'custom-size') {
    return { width: customWidth || 1080, height: customHeight || 1080 };
  }
  if (presetId) {
    const preset = getPresetById(presetId);
    if (preset) return { width: preset.width, height: preset.height };
  }
  return { width: 1080, height: 1080 };
}
