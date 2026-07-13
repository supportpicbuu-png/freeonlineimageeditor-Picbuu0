import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useAppStore } from '../store/appStore';
import type { ImageInfo } from '../types';

const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_SIZE = 100 * 1024 * 1024; // 100MB

const UploadCard: React.FC = () => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const { imageInfo, setImageInfo, uploadError, setUploadError } = useAppStore();

  const validateAndLoad = useCallback((file: File) => {
    setUploadError(null);

    // Check type
    if (!ACCEPTED_TYPES.includes(file.type.toLowerCase())) {
      setUploadError("This file type isn't supported. Please use JPG, PNG, or WEBP.");
      return;
    }

    // Check size
    if (file.size > MAX_SIZE) {
      setUploadError('Maximum upload size is 100 MB.');
      return;
    }

    // Load image
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const info: ImageInfo = {
        file,
        element: img,
        width: img.naturalWidth,
        height: img.naturalHeight,
        size: file.size,
        format: file.type.split('/')[1]?.toUpperCase() || 'UNKNOWN',
        name: file.name,
      };
      setImageInfo(info);
      setUploadError(null);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      setUploadError('This image appears to be corrupted. Please try another file.');
    };

    img.src = url;
  }, [setImageInfo, setUploadError]);

  // Clipboard paste
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) {
            e.preventDefault();
            validateAndLoad(file);
            return;
          }
        }
      }
    };

    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, [validateAndLoad]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      validateAndLoad(files[0]);
    }
  }, [validateAndLoad]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleClick = () => {
    fileRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      validateAndLoad(files[0]);
    }
    // Reset so same file can be re-selected
    e.target.value = '';
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (imageInfo?.element.src) {
      URL.revokeObjectURL(imageInfo.element.src);
    }
    setImageInfo(null);
  };

  return (
    <div id="upload" style={{ position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: '8px' }}>
        <span className="step-marker">step one</span>
        <p className="step-desc">Drop any image here. It stays safely on your device.</p>
      </div>
      <div className="upload-shell reveal">
        <div
          className={`upload-card${dragOver ? ' drag-over' : ''}`}
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          role="button"
          tabIndex={0}
          aria-label="Upload image. Drop a file here or click to browse"
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            capture="environment"
            onChange={handleFileChange}
            style={{ display: 'none' }}
            aria-hidden="true"
          />
          <div className="upload-icon" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
              <path d="M15 20V6M15 6L9 12M15 6L21 12" stroke="#ff2e93" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 22V24C5 25.1 5.9 26 7 26H23C24.1 26 25 25.1 25 24V22" stroke="#ffd400" strokeWidth="2.4" strokeLinecap="round"/>
            </svg>
          </div>
          <h3>drop your photo here</h3>
          <p>or click to browse · JPG, PNG, WEBP up to 100MB</p>
          <div className="formats" aria-hidden="true">
            <span className="chip-mini">JPG</span>
            <span className="chip-mini">PNG</span>
            <span className="chip-mini">WEBP</span>
          </div>
        </div>

        {uploadError && (
          <div className="upload-error" role="alert" aria-live="assertive">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="#d32f2f" strokeWidth="1.5"/>
              <path d="M8 5v3.5M8 10.5v.5" stroke="#d32f2f" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            {uploadError}
          </div>
        )}
      </div>

      {imageInfo && (
        <div className="image-info" role="status" aria-label="Uploaded image information">
          <img
            className="thumb"
            src={imageInfo.element.src}
            alt={`Thumbnail of ${imageInfo.name}`}
          />
          <div className="info-text">
            <div className="filename" title={imageInfo.name}>{imageInfo.name}</div>
            <div className="meta">
              {imageInfo.width} × {imageInfo.height} · {formatFileSize(imageInfo.size)} · {imageInfo.format}
            </div>
          </div>
          <button
            className="remove-btn"
            onClick={removeImage}
            aria-label="Remove uploaded image"
            title="Remove image"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadCard;
