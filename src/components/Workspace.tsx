import React from 'react';
import CanvasPreview from './CanvasPreview';
import BackgroundOptions from './BackgroundOptions';
const Workspace: React.FC = () => {

  // Allow rendering even without imageInfo to satisfy 'show everything'

  return (
    <div id="workspace" style={{ marginTop: '60px' }}>
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <span className="step-marker">step three</span>
        <p className="step-desc">Zoom, pan, and tweak the background to perfection.</p>
      </div>
      <div className="workspace" role="region" aria-label="Image editing workspace">
        <div>
          <CanvasPreview />
        </div>
        <div className="workspace-options" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <BackgroundOptions />
          <div style={{ padding: '16px 0', borderTop: '1px solid var(--line)' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 700, margin: '0 0 10px', color: 'var(--ink)' }}>Keyboard Shortcuts</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '12px', color: 'var(--ink-soft)', fontWeight: 500 }}>
              <span><kbd style={kbdStyle}>↑↓←→</kbd> Move</span>
              <span><kbd style={kbdStyle}>Shift</kbd>+<kbd style={kbdStyle}>↑↓←→</kbd> Fast</span>
              <span><kbd style={kbdStyle}>Ctrl</kbd>+<kbd style={kbdStyle}>Scroll</kbd> Zoom</span>
              <span><kbd style={kbdStyle}>Ctrl</kbd>+<kbd style={kbdStyle}>Z</kbd> Undo</span>
              <span><kbd style={kbdStyle}>Ctrl</kbd>+<kbd style={kbdStyle}>Shift</kbd>+<kbd style={kbdStyle}>Z</kbd> Redo</span>
              <span><kbd style={kbdStyle}>Del</kbd> Remove BG</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const kbdStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '2px 6px',
  background: '#f0eef4',
  borderRadius: '4px',
  fontSize: '11px',
  fontWeight: 700,
  fontFamily: 'monospace',
  border: '1px solid #e0dee6',
};

export default Workspace;
