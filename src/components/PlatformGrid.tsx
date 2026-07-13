import React from 'react';
import { PLATFORMS } from '../data/presets';
import { useAppStore } from '../store/appStore';

const PlatformGrid: React.FC = () => {
  const { selectedPlatformId, selectPlatform } = useAppStore();

  // Removed !imageInfo early return to show everything always

  return (
    <div id="platforms" style={{ marginTop: '60px' }}>
      <div className="section-head" style={{ marginBottom: '16px' }}>
        <span className="step-marker">step two</span>
        <p className="step-desc">Pick your destination. We know the exact pixel sizes.</p>
      </div>
      <div className="platform-grid-wrap">
        {/* Doodle decorations */}
        <svg className="doodle grid-doodle-camera" width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
          <rect className="wiggle" x="4" y="13" width="38" height="26" rx="5" stroke="currentColor" strokeWidth="2.2"/>
          <path className="wiggle" d="M16 13 L20 7 H26 L30 13" stroke="currentColor" strokeWidth="2.2" fill="none"/>
          <circle className="wiggle" cx="23" cy="26" r="7" stroke="currentColor" strokeWidth="2.2"/>
        </svg>
        <svg className="doodle grid-doodle-heart" width="40" height="36" viewBox="0 0 40 36" fill="none" aria-hidden="true">
          <path className="wiggle" d="M20 33 C 4 22, 2 10, 12 5 C 17 2.5, 20 7, 20 10 C 20 7, 23 2.5, 28 5 C 38 10, 36 22, 20 33 Z" stroke="currentColor" strokeWidth="2.2" fill="none"/>
        </svg>

        <div className="platform-grid" role="radiogroup" aria-label="Select a social media platform">
          {PLATFORMS.map((platform, index) => (
            <div
              key={platform.id}
              className={`platform-card${platform.id === 'instagram' ? ' faved' : ''}${selectedPlatformId === platform.id ? ' selected' : ''}`}
              onClick={() => selectPlatform(platform.id === selectedPlatformId ? null : platform.id)}
              role="radio"
              aria-checked={selectedPlatformId === platform.id}
              aria-label={`${platform.name} — ${platform.presets.length} presets`}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectPlatform(platform.id === selectedPlatformId ? null : platform.id);
                }
              }}
            >
              {index === 0 && (
                <>
                  <span className="fave-tag" aria-hidden="true">my fave!</span>
                  <svg className="scribble-circle" viewBox="0 0 160 150" fill="none" preserveAspectRatio="none" aria-hidden="true">
                    <path className="wiggle" d="M20 18 C 60 4, 120 2, 145 22 C 158 40, 156 100, 138 122 C 112 148, 40 150, 16 128 C 0 112, 2 40, 20 18 Z" stroke="currentColor" strokeWidth="2.4" fill="none"/>
                  </svg>
                </>
              )}
              <div className="p-icon" dangerouslySetInnerHTML={{ __html: platform.icon }} />
              <div className="p-name">{platform.name}</div>
              <div className="p-count">{platform.presets.length} preset{platform.presets.length !== 1 ? 's' : ''}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlatformGrid;
