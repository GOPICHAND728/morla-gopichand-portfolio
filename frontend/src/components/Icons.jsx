import React from 'react';

export function SkillLogo({ iconKey }) {
  switch (iconKey) {
    case 'python':
      return (
        <span className="skill-badge-icon" style={{ background: '#1e3a5f' }}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              fill="#3776AB"
              d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.8s2.2 3.7 2.2 3.7h1.3v-1.8s-.1-2.2 2.1-2.2h3.8s2.1 0 2.1-2V4.1S15.9 2 11.9 2zm-2 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
            />
            <path
              fill="#FFD43B"
              d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14.2s-2.2-3.7-2.2-3.7h-1.3v1.8s.1 2.2-2.1 2.2h-3.8s-2.1 0-2.1 2v3.4S8.1 22 12.1 22zm2-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0-1.4z"
            />
          </svg>
        </span>
      );
    case 'sql':
      return (
        <span className="skill-badge-icon" style={{ background: '#1e40af' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <ellipse cx="12" cy="6" rx="7" ry="2.5" stroke="#93c5fd" strokeWidth="1.8" />
            <path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" stroke="#93c5fd" strokeWidth="1.8" />
            <path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" stroke="#60a5fa" strokeWidth="1.8" />
          </svg>
        </span>
      );
    case 'html5':
      return (
        <span className="skill-badge-icon" style={{ background: '#e34f26' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              fill="#fff"
              d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4zm12.7 5.2H9.3l.2 2.2h7l-.6 6.2-3.9 1.1-3.9-1.1-.3-2.9h2.1l.1 1.4 2 .5 2-.5.2-2.5H7.6L7 6.1h10l-.3 2.1z"
            />
          </svg>
        </span>
      );
    case 'css3':
      return (
        <span className="skill-badge-icon" style={{ background: '#1572b6' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              fill="#fff"
              d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4zm12.8 5.1l-.2 2.1h-4.7l.2 2h4.3l-.5 5.4-3.9 1.1-3.9-1.1-.3-2.8h2.1l.1 1.3 2 .5 2-.5.2-2.2H7.8l-.2-2h6.8l.2-1.9H7.3L7.1 6h9.9l-.2 2.1z"
            />
          </svg>
        </span>
      );
    case 'javascript':
      return (
        <span className="skill-badge-icon" style={{ background: '#f7df1e', color: '#111827' }}>
          <span style={{ fontWeight: 800, fontSize: '0.76rem', letterSpacing: '-0.03em' }}>JS</span>
        </span>
      );
    case 'react':
      return (
        <span className="skill-badge-icon" style={{ background: '#0e293b' }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="2.1" fill="#61dafb" />
            <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61dafb" strokeWidth="1.4" />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.5"
              stroke="#61dafb"
              strokeWidth="1.4"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.5"
              stroke="#61dafb"
              strokeWidth="1.4"
              transform="rotate(120 12 12)"
            />
          </svg>
        </span>
      );
    case 'django':
      return (
        <span className="skill-badge-icon" style={{ background: '#092e20' }}>
          <span style={{ fontWeight: 800, fontSize: '0.78rem', color: '#44b78b' }}>dj</span>
        </span>
      );
    case 'flask':
      return (
        <span className="skill-badge-icon" style={{ background: '#1f2937' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path
              d="M9 3h6M10 3v5.5L5.5 17a2.2 2.2 0 0 0 1.9 3.3h9.2a2.2 2.2 0 0 0 1.9-3.3L14 8.5V3"
              stroke="#e2e8f0"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case 'mysql':
      return (
        <span className="skill-badge-icon" style={{ background: '#00618a' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path
              d="M4 16c2.5-5 6.5-8 11-8 2 0 3.6.7 4.8 1.9-1.4.2-2.5 1-3 2.2 1.2.4 2.1 1.3 2.5 2.5-1.8-.3-3.4.3-4.6 1.5-2.8-1-6.1-.8-10.7-.1z"
              stroke="#fbbf24"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case 'sqlite':
      return (
        <span className="skill-badge-icon" style={{ background: '#0f4c81' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <rect x="5" y="4" width="14" height="16" rx="2" stroke="#7dd3fc" strokeWidth="1.8" />
            <path d="M8 9h8M8 13h6M8 17h4" stroke="#7dd3fc" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 'langchain':
      return (
        <span className="skill-badge-icon" style={{ background: '#14532d' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path
              d="M9 7H7a4 4 0 0 0 0 8h2m6-8h2a4 4 0 0 1 0 8h-2M8.5 11h7"
              stroke="#4ade80"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );
    case 'faiss':
      return (
        <span className="skill-badge-icon" style={{ background: '#312e81' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="5.5" stroke="#a5b4fc" strokeWidth="1.8" />
            <path d="M15.2 15.2L19.5 19.5" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" />
            <circle cx="11" cy="11" r="1.8" fill="#2dd4bf" />
          </svg>
        </span>
      );
    case 'huggingface':
      return (
        <span className="skill-badge-icon" style={{ background: '#78350f' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="7.5" fill="#fbbf24" />
            <circle cx="9.5" cy="10.5" r="1" fill="#1e293b" />
            <circle cx="14.5" cy="10.5" r="1" fill="#1e293b" />
            <path d="M9 13.8c.8 1.2 2 1.7 3 1.7s2.2-.5 3-1.7" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 'git':
      return (
        <span className="skill-badge-icon" style={{ background: '#f05032' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <circle cx="8" cy="6" r="2" fill="#fff" />
            <circle cx="8" cy="18" r="2" fill="#fff" />
            <circle cx="16" cy="12" r="2" fill="#fff" />
            <path d="M8 8v8M8 8c0 3 8 1 8 4" stroke="#fff" strokeWidth="1.8" />
          </svg>
        </span>
      );
    case 'github':
      return (
        <span className="skill-badge-icon" style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.14)' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="#f8fafc" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
          </svg>
        </span>
      );
    case 'vscode':
      return (
        <span className="skill-badge-icon" style={{ background: '#007acc' }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path d="M16.5 4L8 12l8.5 8 3.5-1.8V5.8L16.5 4zM4 9l4 3-4 3V9z" fill="#fff" />
          </svg>
        </span>
      );
    default:
      return (
        <span className="skill-badge-icon" style={{ background: '#334155' }}>
          <span style={{ fontWeight: 700, fontSize: '0.75rem' }}>{iconKey.slice(0, 2).toUpperCase()}</span>
        </span>
      );
  }
}

export function ProfileAvatar({ imageSrc, name }) {
  return (
    <div className="hero-avatar-ring">
      <img
        src={imageSrc || '/assets/profile.jpg'}
        alt={name}
        className="hero-avatar-photo"
      />
    </div>
  );
}

export function ProjectCover({ coverImage, variant = 'rag', title }) {
  if (coverImage) {
    return (
      <div className="project-cover-photo-wrap">
        <img src={coverImage} alt={`${title} cover`} className="project-cover-photo" />
      </div>
    );
  }

  const gradients = {
    rag: 'linear-gradient(135deg, #5b6cf9 0%, #2dd4bf 100%)',
    portfolio: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
  };

  return (
    <div
      className="project-cover"
      style={{ background: gradients[variant] || gradients.rag }}
      aria-label={`${title} preview`}
    >
      <div className="project-mockup-window">
        <div className="mockup-topbar">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="mockup-body">
          <div className="mockup-bar short" style={{ background: '#4f46e5' }} />
          <div className="mockup-grid-3">
            <div className="mockup-tile" style={{ background: '#e0e7ff' }}>
              <span className="mockup-pill" style={{ background: '#6366f1' }} />
              <span className="mockup-line" />
            </div>
            <div className="mockup-tile" style={{ background: '#ccfbf1' }}>
              <span className="mockup-pill" style={{ background: '#0d9488' }} />
              <span className="mockup-line" />
            </div>
            <div className="mockup-tile" style={{ background: '#f1f5f9' }}>
              <span className="mockup-pill" style={{ background: '#475569' }} />
              <span className="mockup-line" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
