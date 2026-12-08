import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function MediaModal({ title, items, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [title, items]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [items.length, onClose]);

  if (!items || items.length === 0) return null;
  const current = items[activeIndex];

  return (
    <div
      className="media-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} media gallery`}
      onClick={onClose}
    >
      <div className="media-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="media-modal-header">
          <div>
            <h3 className="media-modal-title">{title}</h3>
            <p className="media-modal-caption">
              {current.caption} ({activeIndex + 1} of {items.length})
            </p>
          </div>
          <button
            type="button"
            className="media-close-btn"
            aria-label="Close media modal"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="media-stage">
          {items.length > 1 && (
            <button
              type="button"
              className="media-nav-btn media-nav-prev"
              aria-label="Previous media item"
              onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {current.type === 'video' ? (
            <video
              key={current.src}
              src={current.src}
              controls
              autoPlay
              playsInline
              className="media-stage-video"
            />
          ) : (
            <img
              key={current.src}
              src={current.src}
              alt={current.caption}
              className="media-stage-img"
            />
          )}

          {items.length > 1 && (
            <button
              type="button"
              className="media-nav-btn media-nav-next"
              aria-label="Next media item"
              onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {items.length > 1 && (
          <div className="media-thumb-strip">
            {items.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                className={`media-thumb-btn ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {item.type === 'video' ? (
                  <span className="media-thumb-video-tag">Video</span>
                ) : (
                  <img src={item.src} alt={item.caption} className="media-thumb-img" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
