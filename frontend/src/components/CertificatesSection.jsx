import React, { useRef, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, Download, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.js';

export function CertificatesSection() {
  const trackRef = useRef(null);
  const [failedThumbIds, setFailedThumbIds] = useState({});

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    const offset = direction === 'left' ? -378 : 378;
    trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="cert-carousel-block">
      <div className="cert-header-row">
        <div>
          <h3 className="subsection-title cert-heading-tight">Certifications</h3>
          <p className="cert-subtitle">
            Professional certifications that validate my expertise in various technologies.
          </p>
        </div>

        <div className="cert-scroll-controls">
          <button
            type="button"
            className="cert-scroll-btn"
            aria-label="Scroll certificates left"
            onClick={() => scrollTrack('left')}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="cert-scroll-btn"
            aria-label="Scroll certificates right"
            onClick={() => scrollTrack('right')}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="cert-carousel-track" aria-label="Certificates">
        {portfolioData.certifications.map((cert) => {
          const thumbFailed = failedThumbIds[cert.id];
          return (
            <article key={cert.id} className="cert-carousel-card">
              <div className="cert-preview-box">
                {!thumbFailed ? (
                  <img
                    src={cert.thumbnailUrl}
                    alt={`${cert.title} preview`}
                    className="cert-preview-img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedThumbIds((prev) => ({ ...prev, [cert.id]: true }))
                    }
                  />
                ) : (
                  <div className="cert-preview-fallback">
                    <Award size={28} className="cert-icon" />
                    <span>{cert.issuer}</span>
                  </div>
                )}
              </div>

              <div className="cert-card-body">
                <h4 className="cert-title">{cert.title}</h4>
                <p className="cert-issuer">{cert.issuer}</p>

                <div className="cert-actions">
                  <a
                    href={cert.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-cert"
                  >
                    <ExternalLink size={13} />
                    <span>View</span>
                  </a>
                  <a
                    href={cert.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline btn-cert"
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
