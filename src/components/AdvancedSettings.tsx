import React from 'react';
import BackgroundOptions from './BackgroundOptions';

const AdvancedSettings: React.FC = () => {
  return (
    <div id="advanced" style={{ marginTop: '60px' }}>
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <span className="step-marker">step four</span>
        <p className="step-desc">Customize backgrounds, blurs, and extra details.</p>
      </div>
      <div 
        className="advanced-panel" 
        role="region" 
        aria-label="Advanced settings panel" 
        style={{ 
          background: 'var(--white)', 
          padding: '24px', 
          borderRadius: 'var(--radius-md)', 
          border: '1px solid var(--line)', 
          boxShadow: '0 4px 12px rgba(23,22,28,0.03)' 
        }}
      >
        <BackgroundOptions />
      </div>
    </div>
  );
};

export default AdvancedSettings;
