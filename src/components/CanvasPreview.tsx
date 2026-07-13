import React, { useRef, useEffect, useCallback, useState } from 'react';
import { useAppStore } from '../store/appStore';
import { getTargetDimensions } from '../data/presets';
import { renderToCanvas, createWorkingBitmap } from '../engine/compositor';

const CanvasPreview: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number>(0);
  const workingBitmapRef = useRef<HTMLCanvasElement | null>(null);
  const isDraggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(false);

  const {
    imageInfo,
    selectedPresetId,
    customWidth,
    customHeight,
    transform,
    cropMode,
    background,
  } = useAppStore();

  const dims = getTargetDimensions(selectedPresetId, customWidth, customHeight);

  // Create working bitmap when image changes
  useEffect(() => {
    if (imageInfo?.element) {
      try {
        workingBitmapRef.current = createWorkingBitmap(imageInfo.element);
      } catch {
        workingBitmapRef.current = null;
      }
    } else {
      workingBitmapRef.current = null;
    }
  }, [imageInfo]);

  // Render loop
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const sourceImage = workingBitmapRef.current || imageInfo?.element || null;
    if (!sourceImage) {
      // Draw placeholder
      const ctx = canvas.getContext('2d');
      if (ctx) {
        if (canvas.width !== dims.width || canvas.height !== dims.height) {
          canvas.width = dims.width;
          canvas.height = dims.height;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#f8f7fd';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    try {
      renderToCanvas(canvas, sourceImage, dims.width, dims.height, cropMode, transform, background);
    } catch (err) {
      console.error('Canvas render error:', err);
    }
  }, [imageInfo, dims.width, dims.height, cropMode, transform, background]);

  useEffect(() => {
    const doRender = () => {
      render();
      animFrameRef.current = requestAnimationFrame(doRender);
    };
    animFrameRef.current = requestAnimationFrame(doRender);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [render]);

  // Mouse drag for positioning
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!imageInfo) return;
    isDraggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    document.body.style.cursor = 'grabbing';
  }, [imageInfo]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };

    const state = useAppStore.getState();
    state.setTransform({
      posX: state.transform.posX + dx,
      posY: state.transform.posY + dy,
    });
  }, []);

  const handleMouseUp = useCallback(() => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      document.body.style.cursor = '';
      useAppStore.getState().pushHistory();
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  // Touch drag
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (!imageInfo) return;
    if (e.touches.length === 1) {
      isDraggingRef.current = true;
      lastPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  }, [imageInfo]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDraggingRef.current || e.touches.length !== 1) return;
    e.preventDefault();
    const dx = e.touches[0].clientX - lastPosRef.current.x;
    const dy = e.touches[0].clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };

    const state = useAppStore.getState();
    state.setTransform({
      posX: state.transform.posX + dx,
      posY: state.transform.posY + dy,
    });
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      useAppStore.getState().pushHistory();
    }
  }, []);

  // Pinch-to-zoom
  const lastPinchDistRef = useRef(0);
  const handleTouchMoveMulti = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      if (lastPinchDistRef.current > 0) {
        const scale = dist / lastPinchDistRef.current;
        const state = useAppStore.getState();
        const newZoom = Math.min(3, Math.max(0.5, state.transform.zoom * scale));
        state.setTransform({ zoom: newZoom });
      }
      lastPinchDistRef.current = dist;
    }
  }, []);

  const handleTouchEndMulti = useCallback(() => {
    lastPinchDistRef.current = 0;
  }, []);

  // Mouse wheel zoom on canvas
  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const state = useAppStore.getState();
      const delta = e.deltaY > 0 ? -0.05 : 0.05;
      const newZoom = Math.min(3, Math.max(0.5, state.transform.zoom + delta));
      state.setTransform({ zoom: newZoom });
    }
  }, []);

  if (!selectedPresetId) {
    return (
      <div className="canvas-mock">
        <div className="canvas-frame" style={{ aspectRatio: '1/1' }}>
          <div className="no-image-placeholder">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <rect x="4" y="4" width="32" height="32" rx="6" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3"/>
              <path d="M14 20L18 16L26 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="15" cy="14" r="2" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>Select a platform &amp; preset above</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="canvas-mock" ref={containerRef}>
      <svg className="doodle corner-bracket tl" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path className="wiggle" d="M2 20 V4 H18" stroke="currentColor" strokeWidth="3" fill="none"/>
      </svg>
      <svg className="doodle corner-bracket br" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path className="wiggle" d="M2 20 V4 H18" stroke="currentColor" strokeWidth="3" fill="none"/>
      </svg>

      <div
        className="canvas-frame"
        style={{ aspectRatio: `${dims.width}/${dims.height}`, touchAction: 'none' }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={(e) => {
          if (e.touches.length >= 2) handleTouchMoveMulti(e);
          else handleTouchMove(e);
        }}
        onTouchEnd={() => { handleTouchEnd(); handleTouchEndMulti(); }}
        onWheel={handleWheel}
        role="img"
        aria-label={`Canvas preview ${dims.width}×${dims.height}`}
      >
        <canvas
          ref={canvasRef}
          width={dims.width}
          height={dims.height}
          style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px' }}
        />
        <div className={`grid-overlay${showGrid ? ' visible' : ''}`} aria-hidden="true" />
        <div className="badge" aria-hidden="true">{dims.width} × {dims.height}</div>
      </div>

      <TransformControls showGrid={showGrid} setShowGrid={setShowGrid} />
    </div>
  );
};

// Transform controls sub-component
const TransformControls: React.FC<{ showGrid: boolean; setShowGrid: (v: boolean) => void }> = ({ showGrid, setShowGrid }) => {
  const { transform, setTransform, cropMode, setCropMode, pushHistory } = useAppStore();

  const rotateLeft = () => {
    setTransform({ rotation: ((transform.rotation - 90) % 360 + 360) % 360 });
    pushHistory();
  };
  const rotateRight = () => {
    setTransform({ rotation: (transform.rotation + 90) % 360 });
    pushHistory();
  };
  const flipH = () => {
    setTransform({ flipH: !transform.flipH });
    pushHistory();
  };
  const flipV = () => {
    setTransform({ flipV: !transform.flipV });
    pushHistory();
  };

  const handleZoomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTransform({ zoom: parseFloat(e.target.value) });
  };
  const handleZoomEnd = () => {
    pushHistory();
  };

  const zoomPercent = Math.round(transform.zoom * 100);
  const zoomFraction = ((transform.zoom - 0.5) / 2.5) * 100;

  return (
    <>
      <div className="canvas-tools">
        <button
          className="tool-btn"
          onClick={rotateLeft}
          aria-label="Rotate left 90 degrees"
          title="Rotate left"
        >
          <svg viewBox="0 0 16 16" fill="none"><path d="M2 8a6 6 0 1 1 1.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M2 12.5V8h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <button
          className="tool-btn"
          onClick={rotateRight}
          aria-label="Rotate right 90 degrees"
          title="Rotate right"
        >
          <svg viewBox="0 0 16 16" fill="none"><path d="M14 8a6 6 0 1 0-1.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M14 12.5V8h-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <button
          className={`tool-btn${transform.flipH ? ' active' : ''}`}
          onClick={flipH}
          aria-label="Flip horizontal"
          title="Flip horizontal"
        >
          <svg viewBox="0 0 16 16" fill="none"><path d="M8 2v12M3 5l-1 3 1 3M13 5l1 3-1 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <button
          className={`tool-btn${transform.flipV ? ' active' : ''}`}
          onClick={flipV}
          aria-label="Flip vertical"
          title="Flip vertical"
        >
          <svg viewBox="0 0 16 16" fill="none"><path d="M2 8h12M5 3L8 2l3 1M5 13l3 1 3-1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <button
          className={`tool-btn${showGrid ? ' active' : ''}`}
          onClick={() => setShowGrid(!showGrid)}
          aria-label="Toggle grid overlay"
          title="Toggle grid"
        >
          <svg viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5"/><path d="M6 2v12M10 2v12M2 6h12M2 10h12" stroke="currentColor" strokeWidth="1"/></svg>
        </button>
      </div>

      <div className="zoom-row">
        <span>ZOOM</span>
        <input
          type="range"
          min="0.5"
          max="3"
          step="0.01"
          value={transform.zoom}
          onChange={handleZoomChange}
          onMouseUp={handleZoomEnd}
          onTouchEnd={handleZoomEnd}
          aria-label="Zoom level"
          style={{
            flex: 1,
            height: '6px',
            borderRadius: '999px',
            WebkitAppearance: 'none',
            appearance: 'none' as any,
            background: `linear-gradient(90deg, var(--pink) 0%, var(--yellow) ${zoomFraction}%, var(--line) ${zoomFraction}%)`,
            outline: 'none',
            cursor: 'pointer',
          }}
        />
        <span className="zoom-value">{zoomPercent}%</span>
      </div>

      <div className="crop-toggle">
        <button
          className={`crop-btn${cropMode === 'fill' ? ' active' : ''}`}
          onClick={() => { setCropMode('fill'); pushHistory(); }}
          aria-label="Fill crop mode - image covers canvas"
        >
          Fill
        </button>
        <button
          className={`crop-btn${cropMode === 'fit' ? ' active' : ''}`}
          onClick={() => { setCropMode('fit'); pushHistory(); }}
          aria-label="Fit crop mode - full image visible"
        >
          Fit
        </button>
      </div>
    </>
  );
};

export default CanvasPreview;
