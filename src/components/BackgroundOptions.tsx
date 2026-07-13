import React from 'react';
import { useAppStore } from '../store/appStore';
import type { BackgroundType, GradientDirection } from '../types';

const SOLID_PRESETS = [
  { color: '#ffffff', name: 'White' },
  { color: '#000000', name: 'Black' },
  { color: '#e8e8e8', name: 'Light Gray' },
  { color: '#333333', name: 'Dark Gray' },
];

const BackgroundOptions: React.FC = () => {
  const { background, setBackground, exportSettings, setExportSettings } = useAppStore();

  const setType = (type: BackgroundType) => {
    setBackground({ type });
    // Auto-switch to PNG if transparent
    if (type === 'transparent' && exportSettings.format !== 'png') {
      setExportSettings({ format: 'png' });
    }
  };

  return (
    <div aria-label="Background options">
      {/* Background type tabs */}
      <div className="bg-type-tabs" role="tablist" aria-label="Background type">
        {(['solid', 'gradient', 'transparent', 'blurred', 'custom'] as BackgroundType[]).map((type) => (
          <button
            key={type}
            className={`bg-tab${background.type === type ? ' active' : ''}`}
            onClick={() => setType(type)}
            role="tab"
            aria-selected={background.type === type}
            aria-label={`${type} background`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Solid color options */}
      {background.type === 'solid' && (
        <div>
          <div className="color-presets">
            {SOLID_PRESETS.map((preset) => (
              <div
                key={preset.color}
                className={`color-swatch${background.solidColor === preset.color ? ' selected' : ''}`}
                style={{ background: preset.color }}
                onClick={() => setBackground({ solidColor: preset.color })}
                role="button"
                aria-label={`${preset.name} background`}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setBackground({ solidColor: preset.color });
                }}
              />
            ))}
          </div>
          <div className="color-input-row">
            <input
              type="color"
              value={background.solidColor}
              onChange={(e) => setBackground({ solidColor: e.target.value })}
              aria-label="Custom color picker"
            />
            <input
              type="text"
              value={background.solidColor}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9a-fA-F]{0,6}$/.test(v)) setBackground({ solidColor: v });
              }}
              placeholder="#ffffff"
              aria-label="Hex color value"
              maxLength={7}
            />
          </div>
        </div>
      )}

      {/* Gradient options */}
      {background.type === 'gradient' && (
        <div className="gradient-controls">
          <div
            className="gradient-preview"
            style={{
              background: getGradientCSS(
                background.gradientColor1,
                background.gradientColor2,
                background.gradientDirection,
              ),
            }}
          />
          <div className="color-input-row">
            <input
              type="color"
              value={background.gradientColor1}
              onChange={(e) => setBackground({ gradientColor1: e.target.value })}
              aria-label="Gradient start color"
            />
            <input
              type="text"
              value={background.gradientColor1}
              onChange={(e) => {
                if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value))
                  setBackground({ gradientColor1: e.target.value });
              }}
              aria-label="Gradient start hex"
              maxLength={7}
            />
            <span style={{ color: 'var(--ink-soft)', fontWeight: 700, fontSize: '12px' }}>→</span>
            <input
              type="color"
              value={background.gradientColor2}
              onChange={(e) => setBackground({ gradientColor2: e.target.value })}
              aria-label="Gradient end color"
            />
            <input
              type="text"
              value={background.gradientColor2}
              onChange={(e) => {
                if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value))
                  setBackground({ gradientColor2: e.target.value });
              }}
              aria-label="Gradient end hex"
              maxLength={7}
            />
          </div>
          <div className="gradient-dir-btns">
            {(['horizontal', 'vertical', 'diagonal', 'radial'] as GradientDirection[]).map((dir) => (
              <button
                key={dir}
                className={`gradient-dir-btn${background.gradientDirection === dir ? ' active' : ''}`}
                onClick={() => setBackground({ gradientDirection: dir })}
                aria-label={`${dir} gradient direction`}
              >
                {dir.charAt(0).toUpperCase() + dir.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Transparent info */}
      {background.type === 'transparent' && (
        <div style={{ padding: '8px 0', fontSize: '13px', color: 'var(--ink-soft)', fontWeight: 500 }}>
          <p style={{ margin: 0 }}>
            Transparent background will be exported as PNG. The checkerboard pattern shown in the preview represents transparency.
          </p>
        </div>
      )}

      {/* Blurred background controls */}
      {background.type === 'blurred' && (
        <div>
          <div className="slider-control">
            <label>Blur</label>
            <input
              type="range"
              min={0}
              max={100}
              value={background.blurStrength}
              onChange={(e) => setBackground({ blurStrength: Number(e.target.value) })}
              aria-label="Blur strength"
            />
            <span className="slider-value">{background.blurStrength}</span>
          </div>
          <div className="slider-control">
            <label>Brightness</label>
            <input
              type="range"
              min={-50}
              max={50}
              value={background.blurBrightness}
              onChange={(e) => setBackground({ blurBrightness: Number(e.target.value) })}
              aria-label="Brightness adjustment"
            />
            <span className="slider-value">{background.blurBrightness}</span>
          </div>
          <div className="slider-control">
            <label>Contrast</label>
            <input
              type="range"
              min={-50}
              max={50}
              value={background.blurContrast}
              onChange={(e) => setBackground({ blurContrast: Number(e.target.value) })}
              aria-label="Contrast adjustment"
            />
            <span className="slider-value">{background.blurContrast}</span>
          </div>
          <div className="slider-control">
            <label>Saturation</label>
            <input
              type="range"
              min={-50}
              max={50}
              value={background.blurSaturation}
              onChange={(e) => setBackground({ blurSaturation: Number(e.target.value) })}
              aria-label="Saturation adjustment"
            />
            <span className="slider-value">{background.blurSaturation}</span>
          </div>
          <div className="slider-control">
            <label>Opacity</label>
            <input
              type="range"
              min={0}
              max={100}
              value={background.blurOpacity}
              onChange={(e) => setBackground({ blurOpacity: Number(e.target.value) })}
              aria-label="Background opacity"
            />
            <span className="slider-value">{background.blurOpacity}%</span>
          </div>
        </div>
      )}

      {/* Custom background image */}
      {background.type === 'custom' && (
        <div>
          <div style={{ marginBottom: '12px' }}>
            {background.customImage ? (
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink)' }}>Background image loaded</span>
                <button
                  className="crop-btn"
                  onClick={() => setBackground({ customImage: null })}
                  aria-label="Remove background image"
                >
                  Remove
                </button>
              </div>
            ) : (
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 18px',
                  background: 'var(--pink-soft)',
                  borderRadius: '999px',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '13px',
                  color: 'var(--pink)',
                }}
              >
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const img = new Image();
                    img.onload = () => setBackground({ customImage: img });
                    img.src = URL.createObjectURL(file);
                  }}
                />
                Upload background image
              </label>
            )}
          </div>

          {/* Foreground options */}
          <div className="fg-options">
            <h4>Foreground Options</h4>
            <div className="toggle-row">
              <label>Drop Shadow</label>
              <button
                className={`toggle-switch${background.foregroundShadow ? ' on' : ''}`}
                onClick={() => setBackground({ foregroundShadow: !background.foregroundShadow })}
                role="switch"
                aria-checked={background.foregroundShadow}
                aria-label="Toggle foreground shadow"
              />
            </div>
            <div className="slider-control">
              <label>Corners</label>
              <input
                type="range"
                min={0}
                max={50}
                value={background.foregroundRoundedCorners}
                onChange={(e) => setBackground({ foregroundRoundedCorners: Number(e.target.value) })}
                aria-label="Foreground rounded corners radius"
              />
              <span className="slider-value">{background.foregroundRoundedCorners}px</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function getGradientCSS(c1: string, c2: string, dir: GradientDirection): string {
  switch (dir) {
    case 'horizontal': return `linear-gradient(90deg, ${c1}, ${c2})`;
    case 'vertical': return `linear-gradient(180deg, ${c1}, ${c2})`;
    case 'diagonal': return `linear-gradient(135deg, ${c1}, ${c2})`;
    case 'radial': return `radial-gradient(circle, ${c1}, ${c2})`;
  }
}

export default BackgroundOptions;
