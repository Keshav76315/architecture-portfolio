import { useState, useEffect, useCallback, useRef } from 'react';
import './DrawingLightbox.css';

/**
 * DrawingLightbox
 * ===============
 * Modal lightbox for inspecting architectural drawings at high resolution.
 * Supports zoom (mouse wheel + pinch), pan (drag), and keyboard navigation
 * between sheets in a gallery.
 */
export default function DrawingLightbox({ sheets, initialIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const imgRef = useRef(null);

  const currentSheet = sheets[currentIndex];

  // Reset zoom/pan when changing sheets
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          setCurrentIndex((prev) => Math.max(0, prev - 1));
          break;
        case 'ArrowRight':
          setCurrentIndex((prev) => Math.min(sheets.length - 1, prev + 1));
          break;
        case '+':
        case '=':
          setZoom((z) => Math.min(5, z + 0.5));
          break;
        case '-':
          setZoom((z) => Math.max(0.5, z - 0.5));
          break;
        case '0':
          setZoom(1);
          setPan({ x: 0, y: 0 });
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, sheets.length]);

  // Mouse wheel zoom
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.25 : 0.25;
    setZoom((z) => Math.max(0.5, Math.min(5, z + delta)));
  }, []);

  // Pan handlers
  const handleMouseDown = (e) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Prevent right-click context menu on the image
  const handleContextMenu = (e) => e.preventDefault();

  if (!currentSheet) return null;

  return (
    <div
      className="lightbox"
      id="drawing-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Drawing: ${currentSheet.title}`}
    >
      {/* Backdrop */}
      <div className="lightbox__backdrop" onClick={onClose} />

      {/* Header */}
      <div className="lightbox__header">
        <div className="lightbox__info">
          <span className="lightbox__title">{currentSheet.title}</span>
          <span className="lightbox__counter">
            {currentIndex + 1} / {sheets.length}
          </span>
        </div>
        <div className="lightbox__controls">
          <button
            className="lightbox__btn"
            onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
            title="Reset zoom (0)"
          >
            Fit
          </button>
          <button
            className="lightbox__btn"
            onClick={() => setZoom((z) => Math.min(5, z + 0.5))}
            title="Zoom in (+)"
          >
            +
          </button>
          <button
            className="lightbox__btn"
            onClick={() => setZoom((z) => Math.max(0.5, z - 0.5))}
            title="Zoom out (-)"
          >
            &minus;
          </button>
          <span className="lightbox__zoom-level">{Math.round(zoom * 100)}%</span>
          <button className="lightbox__btn lightbox__btn--close" onClick={onClose} title="Close (Esc)">
            &times;
          </button>
        </div>
      </div>

      {/* Image viewport */}
      <div
        className="lightbox__viewport"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onContextMenu={handleContextMenu}
        style={{ cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in' }}
      >
        <img
          ref={imgRef}
          src={currentSheet.url}
          alt={currentSheet.title}
          className="lightbox__image"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: isDragging ? 'none' : 'transform 0.2s ease-out',
          }}
          draggable="false"
        />
      </div>

      {/* Navigation arrows */}
      {sheets.length > 1 && (
        <>
          <button
            className={`lightbox__nav lightbox__nav--prev ${currentIndex === 0 ? 'lightbox__nav--disabled' : ''}`}
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            aria-label="Previous drawing"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            className={`lightbox__nav lightbox__nav--next ${currentIndex === sheets.length - 1 ? 'lightbox__nav--disabled' : ''}`}
            onClick={() => setCurrentIndex((prev) => Math.min(sheets.length - 1, prev + 1))}
            disabled={currentIndex === sheets.length - 1}
            aria-label="Next drawing"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </>
      )}

      {/* Thumbnail strip */}
      {sheets.length > 1 && (
        <div className="lightbox__strip">
          {sheets.map((sheet, idx) => (
            <button
              key={idx}
              className={`lightbox__strip-thumb ${idx === currentIndex ? 'lightbox__strip-thumb--active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to ${sheet.title}`}
            >
              <img src={sheet.thumb || sheet.url} alt={sheet.title} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
