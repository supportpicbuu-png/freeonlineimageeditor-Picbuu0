import React, { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '../store/appStore';
import { getTargetDimensions } from '../data/presets';
import { exportImage, downloadBlob, estimateFileSize, generateFilename } from '../engine/export';
import { renderToCanvas } from '../engine/compositor';
import type { ExportFormat } from '../types';

const DownloadCard: React.FC = () => {
  const {
    imageInfo,
    selectedPresetId,
    selectedPlatformId,
    customWidth,
    customHeight,
    transform,
    cropMode,
    background,
    exportSettings,
    setExportSettings,
    isProcessing,
    setIsProcessing,
    processProgress,
    setProcessProgress,
  } = useAppStore();

  const [estimatedSize, setEstimatedSize] = useState<string>('');
  const [isReady, setIsReady] = useState(false);
  const [statusText, setStatusText] = useState("tap the button when you're ready ✦");

  const dims = getTargetDimensions(selectedPresetId, customWidth, customHeight);
  const canDownload = !!imageInfo && !!selectedPresetId;

  // Generate auto filename
  useEffect(() => {
    if (selectedPlatformId && selectedPresetId) {
      const fn = generateFilename(selectedPlatformId, selectedPresetId, exportSettings.format);
      setExportSettings({ filename: fn });
    }
  }, [selectedPlatformId, selectedPresetId, exportSettings.format]);

  // Estimate file size
  useEffect(() => {
    if (!canDownload) { setEstimatedSize(''); return; }
    
    const timer = setTimeout(async () => {
      try {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = Math.min(dims.width, 400);
        tempCanvas.height = Math.min(dims.height, 400);
        const sourceImage = imageInfo?.element || null;
        renderToCanvas(tempCanvas, sourceImage, tempCanvas.width, tempCanvas.height, cropMode, transform, background);
        
        const sizeBytes = await estimateFileSize(tempCanvas, exportSettings.format, exportSettings.quality);
        // Scale estimate to actual dimensions
        const scaleFactor = (dims.width * dims.height) / (tempCanvas.width * tempCanvas.height);
        const estimated = Math.round(sizeBytes * scaleFactor * 0.85);
        
        if (estimated < 1024) setEstimatedSize(`~${estimated} B`);
        else if (estimated < 1024 * 1024) setEstimatedSize(`~${(estimated / 1024).toFixed(1)} KB`);
        else setEstimatedSize(`~${(estimated / (1024 * 1024)).toFixed(1)} MB`);
      } catch {
        setEstimatedSize('');
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [canDownload, dims.width, dims.height, exportSettings.format, exportSettings.quality, cropMode, transform, background]);

  const handleDownload = useCallback(async () => {
    if (!canDownload || !imageInfo || isProcessing) return;

    setIsProcessing(true);
    setIsReady(false);
    setProcessProgress(0);

    const messages = ["resizing your pic...", "fitting every pixel...", "adding the final polish..."];
    let progress = 0;
    let msgIndex = 0;
    setStatusText(messages[0]);

    // Simulate progress while rendering
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress > 85) progress = 85;
      setProcessProgress(progress);
      
      const newIdx = progress > 66 ? 2 : progress > 33 ? 1 : 0;
      if (newIdx !== msgIndex) {
        msgIndex = newIdx;
        setStatusText(messages[msgIndex]);
      }
    }, 200);

    try {
      // Create full-resolution canvas
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = dims.width;
      exportCanvas.height = dims.height;
      renderToCanvas(exportCanvas, imageInfo.element, dims.width, dims.height, cropMode, transform, background);

      // Export
      const blob = await exportImage(exportCanvas, exportSettings.format, exportSettings.quality);

      clearInterval(interval);
      setProcessProgress(100);
      setStatusText("all done! ✦");

      // Download
      downloadBlob(blob, exportSettings.filename);

      // Confetti!
      launchConfetti();

      setTimeout(() => {
        setIsReady(true);
        setIsProcessing(false);
      }, 350);
    } catch (err) {
      clearInterval(interval);
      setProcessProgress(0);
      setStatusText("something went wrong — try again ✦");
      setIsProcessing(false);
    }
  }, [canDownload, imageInfo, isProcessing, dims, cropMode, transform, background, exportSettings]);

  // Removed early return to always show the download section
  // if (!canDownload) return null;

  return (
    <div className="demo-shell" id="download">
      <div className="section-head" style={{ marginBottom: '28px', position: 'relative' }}>
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" style={{ position: 'absolute', left: 'calc(50% - 90px)', top: '-16px', color: 'var(--yellow)' }} aria-hidden="true">
          <path className="wiggle" d="M13 1 L15.5 10.5 L25 13 L15.5 15.5 L13 25 L10.5 15.5 L1 13 L10.5 10.5 Z" stroke="currentColor" strokeWidth="1.8" fill="none"/>
        </svg>
        <span className="step-marker">step four</span>
        <p className="step-desc">Export high-quality results in an instant.</p>
      </div>

      <div className="download-card">
        {/* Doodle decorations */}
        <svg className="doodle dl-doodle-arrow" width="76" height="64" viewBox="0 0 76 64" fill="none" aria-hidden="true">
          <path className="wiggle" d="M5 5 C 24 8, 38 30, 60 44" stroke="currentColor" strokeWidth="3" fill="none"/>
          <path className="wiggle" d="M44 41 L60 44 L56 27" stroke="currentColor" strokeWidth="3" fill="none"/>
        </svg>
        <svg className="doodle dl-doodle-star" width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path className="wiggle" d="M13 1 L15.5 10.5 L25 13 L15.5 15.5 L13 25 L10.5 15.5 L1 13 L10.5 10.5 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>

        {/* Ready badge */}
        <div className={`ready-badge${isReady ? ' visible' : ''}`} role="status" aria-live="polite">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8.5L6.5 12L13 4" stroke="#1c9a5b" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Ready to download
        </div>

        {/* Status */}
        <div className="status-line" role="status" aria-live="polite">{statusText}</div>

        {/* Progress */}
        <div className="progress-track" role="progressbar" aria-valuenow={Math.round(processProgress)} aria-valuemin={0} aria-valuemax={100}>
          <span className="progress-percent">{processProgress > 0 ? `${Math.round(processProgress)}%` : ''}</span>
          <div className="progress-fill" style={{ width: `${processProgress}%` }} />
        </div>

        {/* Export options */}
        <div className="export-options">
          <div className="export-row">
            <label>Format</label>
            <div className="format-btns">
              {(['jpg', 'png', 'webp'] as ExportFormat[]).map((fmt) => (
                <button
                  key={fmt}
                  className={`format-btn${exportSettings.format === fmt ? ' active' : ''}`}
                  onClick={() => setExportSettings({ format: fmt })}
                  aria-label={`Export as ${fmt.toUpperCase()}`}
                >
                  {fmt.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {exportSettings.format === 'jpg' && (
            <div className="export-row">
              <label>Quality</label>
              <input
                type="range"
                min={10}
                max={100}
                value={exportSettings.quality}
                onChange={(e) => setExportSettings({ quality: Number(e.target.value) })}
                style={{ flex: 1 }}
                aria-label="JPEG quality"
              />
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--pink)', minWidth: '36px', textAlign: 'right' }}>
                {exportSettings.quality}%
              </span>
            </div>
          )}

          <div className="export-row">
            <label>Filename</label>
            <input
              type="text"
              className="filename-input"
              value={exportSettings.filename}
              onChange={(e) => setExportSettings({ filename: e.target.value })}
              aria-label="Export filename"
            />
          </div>
        </div>

        {/* Output info */}
        <div className="output-info" aria-label="Output information">
          <span>📐 {dims.width} × {dims.height}px</span>
          {estimatedSize && <span>📦 {estimatedSize}</span>}
        </div>

        {/* Download button */}
        <button
          className="btn btn-primary"
          onClick={handleDownload}
          disabled={isProcessing}
          style={{ width: '100%', justifyContent: 'center' }}
          aria-label="Download resized image"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1v9M8 10L4.5 6.5M8 10l3.5-3.5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 13.5h12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          {isProcessing ? 'Processing...' : 'Download Image'}
        </button>
      </div>

      {/* Mobile sticky download */}
      <div className="sticky-download" aria-hidden="true">
        <button
          className="btn btn-primary"
          onClick={handleDownload}
          disabled={isProcessing || !canDownload}
        >
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path d="M8 1v9M8 10L4.5 6.5M8 10l3.5-3.5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 13.5h12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Download Image
        </button>
      </div>
    </div>
  );
};

// Confetti burst
function launchConfetti() {
  const card = document.querySelector('.download-card');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const colors = ['#ff2e93', '#ff5cab', '#ffd400', '#ffe94d'];
  
  for (let i = 0; i < 26; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + 30;
    const angle = (Math.random() * Math.PI) - Math.PI;
    const dist = 90 + Math.random() * 140;
    const cx = Math.cos(angle) * dist;
    const cy = Math.abs(Math.sin(angle) * dist) + 60;
    piece.style.left = startX + 'px';
    piece.style.top = startY + 'px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty('--cx', cx + 'px');
    piece.style.setProperty('--cy', cy + 'px');
    piece.style.setProperty('--cr', (Math.random() * 360) + 'deg');
    piece.style.animation = `confetti-fall ${0.9 + Math.random() * 0.5}s ease-out forwards`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1500);
  }
}

export default DownloadCard;
