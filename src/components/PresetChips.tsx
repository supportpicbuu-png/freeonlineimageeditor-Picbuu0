import React from 'react';
import { useAppStore } from '../store/appStore';
import { getPlatformById } from '../data/presets';

const PresetChips: React.FC = () => {
  const {
    selectedPlatformId,
    selectedPresetId,
    selectPreset,
    customWidth,
    customHeight,
    setCustomWidth,
    setCustomHeight,
  } = useAppStore();

  if (!selectedPlatformId) return null;

  const platform = getPlatformById(selectedPlatformId);
  if (!platform) return null;

  const isCustom = selectedPlatformId === 'custom';

  return (
    <div aria-label={`${platform.name} preset options`}>
      <div className="preset-chips" role="radiogroup" aria-label="Select a preset size">
        {platform.presets.map((preset) => (
          <div
            key={preset.id}
            className={`preset-chip${selectedPresetId === preset.id ? ' selected' : ''}`}
            onClick={() => selectPreset(preset.id)}
            role="radio"
            aria-checked={selectedPresetId === preset.id}
            aria-label={`${preset.name} — ${preset.width}×${preset.height} pixels`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectPreset(preset.id);
              }
            }}
          >
            <span className="preset-name">{preset.name}</span>
            <span className="preset-dims">{preset.width} × {preset.height}</span>
          </div>
        ))}
      </div>

      {isCustom && selectedPresetId === 'custom-size' && (
        <div className="custom-size-inputs" role="group" aria-label="Custom dimensions">
          <input
            type="number"
            min={1}
            max={10000}
            value={customWidth || ''}
            onChange={(e) => {
              const v = parseInt(e.target.value);
              setCustomWidth(isNaN(v) ? 0 : Math.min(10000, Math.max(0, v)));
            }}
            placeholder="Width"
            aria-label="Width in pixels"
          />
          <span className="x-label" aria-hidden="true">×</span>
          <input
            type="number"
            min={1}
            max={10000}
            value={customHeight || ''}
            onChange={(e) => {
              const v = parseInt(e.target.value);
              setCustomHeight(isNaN(v) ? 0 : Math.min(10000, Math.max(0, v)));
            }}
            placeholder="Height"
            aria-label="Height in pixels"
          />
        </div>
      )}
    </div>
  );
};

export default PresetChips;
