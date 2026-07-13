import React, { useEffect } from 'react';
import { useAppStore } from '../../store/appStore';
import UploadCard from '../UploadCard';
import PlatformGrid from '../PlatformGrid';
import PresetChips from '../PresetChips';
import Workspace from '../Workspace';
import DownloadCard from '../DownloadCard';

interface ToolEditorUIProps {
  hidePlatformSelection?: boolean;
}

const ToolEditorUI: React.FC<ToolEditorUIProps> = ({ hidePlatformSelection }) => {

  // Keyboard shortcuts — global listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const state = useAppStore.getState();
      if (!state.imageInfo || !state.selectedPresetId) return;

      // Skip if focused on input/textarea
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      // Arrow keys: move
      const step = e.shiftKey ? 20 : 5;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        state.setTransform({ posX: state.transform.posX - step });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        state.setTransform({ posX: state.transform.posX + step });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.setTransform({ posY: state.transform.posY - step });
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.setTransform({ posY: state.transform.posY + step });
      }

      // Ctrl+Z / Ctrl+Shift+Z: undo/redo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          state.redo();
        } else {
          state.undo();
        }
      }

      // Delete: remove background image
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (state.background.customImage) {
          e.preventDefault();
          state.setBackground({ customImage: null });
        }
      }
    };

    // Ctrl+Wheel: zoom
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        const state = useAppStore.getState();
        if (!state.imageInfo || !state.selectedPresetId) return;
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.05 : 0.05;
        const newZoom = Math.min(3, Math.max(0.5, state.transform.zoom + delta));
        state.setTransform({ zoom: newZoom });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Load preferences from localStorage
  useEffect(() => {
    try {
      const lastPlatform = localStorage.getItem('resizy_lastPlatform');
      const lastPreset = localStorage.getItem('resizy_lastPreset');
      const lastFormat = localStorage.getItem('resizy_lastFormat');
      const lastQuality = localStorage.getItem('resizy_lastQuality');

      if (lastPlatform) useAppStore.getState().selectPlatform(lastPlatform);
      if (lastPreset) useAppStore.getState().selectPreset(lastPreset);
      if (lastFormat && ['jpg', 'png', 'webp'].includes(lastFormat)) {
        useAppStore.getState().setExportSettings({ format: lastFormat as any });
      }
      if (lastQuality) {
        const q = parseInt(lastQuality);
        if (q >= 10 && q <= 100) useAppStore.getState().setExportSettings({ quality: q });
      }
    } catch {}
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    const unsub = useAppStore.subscribe((state, prev) => {
      try {
        if (state.selectedPlatformId !== prev.selectedPlatformId && state.selectedPlatformId) {
          localStorage.setItem('resizy_lastPlatform', state.selectedPlatformId);
        }
        if (state.selectedPresetId !== prev.selectedPresetId && state.selectedPresetId) {
          localStorage.setItem('resizy_lastPreset', state.selectedPresetId);
        }
        if (state.exportSettings.format !== prev.exportSettings.format) {
          localStorage.setItem('resizy_lastFormat', state.exportSettings.format);
        }
        if (state.exportSettings.quality !== prev.exportSettings.quality) {
          localStorage.setItem('resizy_lastQuality', String(state.exportSettings.quality));
        }
      } catch {}
    });
    return unsub;
  }, []);

  // Security features: prevent casual page saving/scraping
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent Ctrl+S / Cmd+S (Save)
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
      }
      // Prevent Ctrl+P / Cmd+P (Print)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      {/* Grain overlay */}
      <svg className="grain" width="0" height="0" aria-hidden="true">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
      </svg>

      {/* Chalk texture filter */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="chalkTexture" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={7} result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={4.5} xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </svg>

      {/* Ambient blobs */}
      <div className="blob blob-pink" style={{ width: 420, height: 420, top: -120, right: -140 }} aria-hidden="true" />
      <div className="blob blob-yellow" style={{ width: 380, height: 380, top: 420, left: -160 }} aria-hidden="true" />
      <div className="blob blob-pink" style={{ width: 320, height: 320, top: 1400, right: -120 }} aria-hidden="true" />

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        {/* 20 Extra Desktop Doodles */}
        {/* TOP LEFT CLUSTER (0-20%) */}
        <svg className="extra-doodle" width="60" height="60" viewBox="0 0 60 60" style={{ top: '8%', left: '-120px', color: 'var(--pink)' }} aria-hidden="true">
          <path className="wiggle" d="M30 48 C 10 30, 5 15, 15 8 C 22 4, 30 10, 30 15 C 30 10, 38 4, 45 8 C 55 15, 50 30, 30 48 Z" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="40" height="40" viewBox="0 0 40 40" style={{ top: '15%', left: '-50px', color: 'var(--yellow)' }} aria-hidden="true">
          <path className="wiggle" d="M20 5 L24 16 L35 20 L24 24 L20 35 L16 24 L5 20 L16 16 Z" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="50" height="50" viewBox="0 0 50 50" style={{ top: '22%', left: '-130px', color: 'var(--ink)' }} aria-hidden="true">
          <path className="wiggle" d="M10 25 Q 25 5 40 25 T 10 25" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <circle cx="25" cy="25" r="5" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>

        {/* TOP RIGHT CLUSTER (0-20%) */}
        <svg className="extra-doodle" width="50" height="50" viewBox="0 0 50 50" style={{ top: '6%', right: '-80px', color: 'var(--yellow)' }} aria-hidden="true">
          <rect x="5" y="15" width="40" height="25" rx="4" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <circle cx="25" cy="27" r="6" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <path d="M15 15 L20 8 H30 L35 15" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="45" height="45" viewBox="0 0 45 45" style={{ top: '18%', right: '-120px', color: 'var(--pink)' }} aria-hidden="true">
          <path className="wiggle" d="M10 22.5 L35 22.5 M22.5 10 L22.5 35 M15 15 L30 30 M15 30 L30 15" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="60" height="60" viewBox="0 0 60 60" style={{ top: '26%', right: '-50px', color: 'var(--ink)' }} aria-hidden="true">
          <path className="wiggle" d="M15 30 A 15 15 0 0 1 45 30 A 15 15 0 0 1 15 30 Z" stroke="currentColor" strokeWidth="2.5" fill="none" strokeDasharray="5 5"/>
        </svg>

        {/* MID-UPPER LEFT CLUSTER (25-45%) */}
        <svg className="extra-doodle" width="70" height="70" viewBox="0 0 70 70" style={{ top: '32%', left: '-90px', color: 'var(--yellow)' }} aria-hidden="true">
          <path className="wiggle" d="M20 50 C 10 30, 30 10, 50 30 C 60 40, 40 60, 20 50" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="35" height="35" viewBox="0 0 35 35" style={{ top: '40%', left: '-150px', color: 'var(--pink)' }} aria-hidden="true">
          <path className="wiggle" d="M5 17.5 L17.5 5 L30 17.5 L17.5 30 Z" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="55" height="55" viewBox="0 0 55 55" style={{ top: '48%', left: '-60px', color: 'var(--ink)' }} aria-hidden="true">
          <path className="wiggle" d="M10 40 L40 10 M10 10 L40 40" stroke="currentColor" strokeWidth="3" fill="none"/>
        </svg>

        {/* MID-UPPER RIGHT CLUSTER (25-45%) */}
        <svg className="extra-doodle" width="45" height="45" viewBox="0 0 45 45" style={{ top: '35%', right: '-140px', color: 'var(--pink)' }} aria-hidden="true">
          <path className="wiggle" d="M10 20 A 10 10 0 0 1 30 20 A 10 10 0 0 1 35 35 A 15 15 0 0 1 5 35 A 10 10 0 0 1 10 20 Z" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="60" height="60" viewBox="0 0 60 60" style={{ top: '45%', right: '-80px', color: 'var(--yellow)' }} aria-hidden="true">
          <path className="wiggle" d="M30 10 L35 25 H50 L38 35 L42 50 L30 40 L18 50 L22 35 L10 25 H25 Z" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="40" height="40" viewBox="0 0 40 40" style={{ top: '52%', right: '-130px', color: 'var(--ink)' }} aria-hidden="true">
          <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="2.5" fill="none" strokeDasharray="6 4"/>
        </svg>

        {/* MID-LOWER LEFT CLUSTER (50-70%) */}
        <svg className="extra-doodle" width="50" height="50" viewBox="0 0 50 50" style={{ top: '58%', left: '-120px', color: 'var(--pink)' }} aria-hidden="true">
          <rect x="10" y="10" width="30" height="30" rx="8" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <circle cx="25" cy="25" r="8" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <circle cx="33" cy="17" r="1.5" fill="currentColor"/>
        </svg>
        <svg className="extra-doodle" width="35" height="35" viewBox="0 0 35 35" style={{ top: '65%', left: '-50px', color: 'var(--yellow)' }} aria-hidden="true">
          <path className="wiggle" d="M5 25 C 10 10, 20 5, 30 20" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <path className="wiggle" d="M30 20 L25 5 M30 20 L15 25" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="65" height="65" viewBox="0 0 65 65" style={{ top: '72%', left: '-140px', color: 'var(--ink)' }} aria-hidden="true">
          <path className="wiggle" d="M10 50 C 20 30, 40 30, 50 50 C 60 70, 20 70, 10 50" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>

        {/* MID-LOWER RIGHT CLUSTER (50-70%) */}
        <svg className="extra-doodle" width="55" height="55" viewBox="0 0 55 55" style={{ top: '62%', right: '-110px', color: 'var(--ink)' }} aria-hidden="true">
          <path className="wiggle" d="M15 15 L40 40 M15 40 L40 15 M27.5 5 V50 M5 27.5 H50" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="45" height="45" viewBox="0 0 45 45" style={{ top: '70%', right: '-60px', color: 'var(--pink)' }} aria-hidden="true">
          <path className="wiggle" d="M5 22.5 C 5 10, 15 5, 22.5 5 C 35 5, 40 15, 40 22.5 C 40 35, 30 40, 22.5 40 C 10 40, 5 30, 5 22.5 Z" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <path className="wiggle" d="M15 22.5 L20 27.5 L30 15" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>

        {/* BOTTOM CLUSTERS (75-95%) */}
        <svg className="extra-doodle" width="60" height="60" viewBox="0 0 60 60" style={{ top: '82%', left: '-80px', color: 'var(--pink)' }} aria-hidden="true">
          <path className="wiggle" d="M30 50 C 10 30, 5 15, 15 8 C 22 4, 30 10, 30 15 C 30 10, 38 4, 45 8 C 55 15, 50 30, 30 50 Z" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="50" height="50" viewBox="0 0 50 50" style={{ top: '92%', left: '-130px', color: 'var(--yellow)' }} aria-hidden="true">
          <path className="wiggle" d="M10 25 Q 25 10 40 25 T 10 25" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="65" height="65" viewBox="0 0 65 65" style={{ top: '85%', right: '-130px', color: 'var(--yellow)' }} aria-hidden="true">
          <path className="wiggle" d="M15 45 C 15 15, 50 15, 50 45" stroke="currentColor" strokeWidth="3" fill="none"/>
          <path className="wiggle" d="M40 35 L50 45 L60 35" stroke="currentColor" strokeWidth="3" fill="none"/>
        </svg>
        <svg className="extra-doodle" width="40" height="40" viewBox="0 0 40 40" style={{ top: '95%', right: '-70px', color: 'var(--ink)' }} aria-hidden="true">
          <rect x="5" y="5" width="30" height="30" rx="4" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <path d="M5 20 L35 20 M20 5 L20 35" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </svg>

        {/* 30 MORE DOODLES (Super dense coverage) */}
        {/* Top section */}
        <svg className="extra-doodle" width="20" height="20" viewBox="0 0 20 20" style={{ top: '10%', left: '10%', color: 'var(--yellow)' }}><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="3" fill="none" strokeDasharray="2 4"/></svg>
        <svg className="extra-doodle" width="30" height="30" viewBox="0 0 30 30" style={{ top: '12%', right: '15%', color: 'var(--pink)' }}><path d="M5 15 L25 15 M15 5 L15 25" stroke="currentColor" strokeWidth="3"/></svg>
        <svg className="extra-doodle" width="25" height="25" viewBox="0 0 25 25" style={{ top: '5%', left: '40%', color: 'var(--ink-soft)' }}><path className="wiggle" d="M5 5 L20 20 M20 5 L5 20" stroke="currentColor" strokeWidth="3"/></svg>
        <svg className="extra-doodle" width="35" height="35" viewBox="0 0 35 35" style={{ top: '8%', right: '5%', color: 'var(--yellow)' }}><path className="wiggle" d="M10 17.5 L25 17.5 M17.5 10 L17.5 25" stroke="currentColor" strokeWidth="3" fill="none"/></svg>
        <svg className="extra-doodle" width="40" height="40" viewBox="0 0 40 40" style={{ top: '18%', left: '5%', color: 'var(--pink)' }}><path className="wiggle" d="M5 20 Q 20 5 35 20 T 5 20" stroke="currentColor" strokeWidth="2"/></svg>
        <svg className="extra-doodle" width="20" height="20" viewBox="0 0 20 20" style={{ top: '20%', right: '35%', color: 'var(--ink)' }}><circle cx="10" cy="10" r="6" fill="currentColor"/></svg>

        {/* Mid-Upper section */}
        <svg className="extra-doodle" width="25" height="25" viewBox="0 0 25 25" style={{ top: '28%', left: '20%', color: 'var(--yellow)' }}><path d="M5 12.5 L20 12.5 M12.5 5 L12.5 20" stroke="currentColor" strokeWidth="3"/></svg>
        <svg className="extra-doodle" width="30" height="30" viewBox="0 0 30 30" style={{ top: '30%', right: '25%', color: 'var(--pink)' }}><path className="wiggle" d="M5 15 A 10 10 0 0 1 25 15" stroke="currentColor" strokeWidth="3" fill="none"/></svg>
        <svg className="extra-doodle" width="35" height="35" viewBox="0 0 35 35" style={{ top: '35%', left: '8%', color: 'var(--ink-soft)' }}><rect x="5" y="5" width="25" height="25" rx="5" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
        <svg className="extra-doodle" width="20" height="20" viewBox="0 0 20 20" style={{ top: '38%', right: '5%', color: 'var(--yellow)' }}><path d="M2 10 L18 10 M10 2 L10 18 M4 4 L16 16 M16 4 L4 16" stroke="currentColor" strokeWidth="2"/></svg>
        <svg className="extra-doodle" width="40" height="40" viewBox="0 0 40 40" style={{ top: '42%', left: '25%', color: 'var(--pink)' }}><path className="wiggle" d="M10 20 C 15 5, 25 5, 30 20 C 35 35, 25 35, 10 20" stroke="currentColor" strokeWidth="2" fill="none"/></svg>

        {/* Middle section */}
        <svg className="extra-doodle" width="30" height="30" viewBox="0 0 30 30" style={{ top: '48%', left: '5%', color: 'var(--ink)' }}><path className="wiggle" d="M5 5 L25 25 M25 5 L5 25" stroke="currentColor" strokeWidth="3"/></svg>
        <svg className="extra-doodle" width="25" height="25" viewBox="0 0 25 25" style={{ top: '50%', right: '20%', color: 'var(--yellow)' }}><circle cx="12.5" cy="12.5" r="8" stroke="currentColor" strokeWidth="3" fill="none"/></svg>
        <svg className="extra-doodle" width="35" height="35" viewBox="0 0 35 35" style={{ top: '52%', left: '35%', color: 'var(--pink)' }}><path d="M5 17.5 L30 17.5 M17.5 5 L17.5 30" stroke="currentColor" strokeWidth="3"/></svg>
        <svg className="extra-doodle" width="20" height="20" viewBox="0 0 20 20" style={{ top: '55%', right: '8%', color: 'var(--ink-soft)' }}><path className="wiggle" d="M5 10 Q 10 2 15 10 T 5 10" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
        <svg className="extra-doodle" width="45" height="45" viewBox="0 0 45 45" style={{ top: '60%', left: '15%', color: 'var(--yellow)' }}><path className="wiggle" d="M10 22.5 L35 22.5" stroke="currentColor" strokeWidth="4" strokeDasharray="5 5"/></svg>

        {/* Mid-Lower section */}
        <svg className="extra-doodle" width="30" height="30" viewBox="0 0 30 30" style={{ top: '65%', right: '28%', color: 'var(--pink)' }}><path className="wiggle" d="M15 5 L25 25 L5 25 Z" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
        <svg className="extra-doodle" width="25" height="25" viewBox="0 0 25 25" style={{ top: '68%', left: '5%', color: 'var(--ink)' }}><path d="M5 5 L20 20 M20 5 L5 20" stroke="currentColor" strokeWidth="3"/></svg>
        <svg className="extra-doodle" width="35" height="35" viewBox="0 0 35 35" style={{ top: '72%', right: '15%', color: 'var(--yellow)' }}><rect x="5" y="5" width="25" height="25" stroke="currentColor" strokeWidth="2" fill="none" transform="rotate(45 17.5 17.5)"/></svg>
        <svg className="extra-doodle" width="20" height="20" viewBox="0 0 20 20" style={{ top: '75%', left: '25%', color: 'var(--pink)' }}><circle cx="10" cy="10" r="8" fill="currentColor"/></svg>
        <svg className="extra-doodle" width="40" height="40" viewBox="0 0 40 40" style={{ top: '78%', right: '5%', color: 'var(--ink-soft)' }}><path className="wiggle" d="M5 20 A 15 15 0 0 1 35 20 A 15 15 0 0 1 5 20 Z" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="4 6"/></svg>

        {/* Bottom section */}
        <svg className="extra-doodle" width="30" height="30" viewBox="0 0 30 30" style={{ top: '82%', left: '12%', color: 'var(--yellow)' }}><path d="M15 5 L15 25 M5 15 L25 15" stroke="currentColor" strokeWidth="4"/></svg>
        <svg className="extra-doodle" width="25" height="25" viewBox="0 0 25 25" style={{ top: '85%', right: '22%', color: 'var(--pink)' }}><path className="wiggle" d="M5 5 L20 20 M20 5 L5 20 M12.5 2 L12.5 23 M2 12.5 L23 12.5" stroke="currentColor" strokeWidth="2"/></svg>
        <svg className="extra-doodle" width="35" height="35" viewBox="0 0 35 35" style={{ top: '88%', left: '5%', color: 'var(--ink)' }}><circle cx="17.5" cy="17.5" r="12.5" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
        <svg className="extra-doodle" width="20" height="20" viewBox="0 0 20 20" style={{ top: '92%', right: '10%', color: 'var(--yellow)' }}><rect x="5" y="5" width="10" height="10" fill="currentColor"/></svg>
        <svg className="extra-doodle" width="40" height="40" viewBox="0 0 40 40" style={{ top: '95%', left: '30%', color: 'var(--pink)' }}><path className="wiggle" d="M5 20 Q 20 5 35 20 Q 20 35 5 20" stroke="currentColor" strokeWidth="2.5" fill="none"/></svg>

        {/* 25 MOBILE ONLY DOODLES */}
        {[...Array(25)].map((_, i) => (
          <svg key={`m-${i}`} className="mobile-doodle-only" width="30" height="30" viewBox="0 0 30 30" style={{ 
            top: `${(i * 3.8) + 2}%`, 
            left: i % 2 === 0 ? `${(i * 5) % 20}%` : undefined,
            right: i % 2 !== 0 ? `${(i * 5) % 20}%` : undefined,
            color: i % 2 === 0 ? 'var(--pink)' : 'var(--yellow)' 
          }} aria-hidden="true">
            {i % 3 === 0 && <path className="wiggle" d="M5 15 C 10 5, 20 5, 25 15 C 20 25, 10 25, 5 15" stroke="currentColor" strokeWidth="2.5" fill="none"/>}
            {i % 3 === 1 && <circle cx="15" cy="15" r="8" stroke="currentColor" strokeWidth="2.5" fill="none" strokeDasharray="3 3"/>}
            {i % 3 === 2 && <path className="wiggle" d="M10 10 L20 20 M20 10 L10 20" stroke="currentColor" strokeWidth="3" fill="none"/>}
          </svg>
        ))}
        
        <UploadCard />
        {!hidePlatformSelection && (
          <>
            <PlatformGrid />
            <PresetChips />
          </>
        )}
        <Workspace />
        <DownloadCard />
      </div>
      
      {/* Aria live region for status updates */}
      <div className="sr-only" role="status" aria-live="polite" id="status-region" />
    </>
  );
};

export default ToolEditorUI;
