import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.js';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand-logo" onClick={closeMenu}>
          {portfolioData.brandName}
          <span className="brand-accent">{portfolioData.brandSuffix}</span>
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Primary navigation">
          <a href="#home" className="nav-link" onClick={closeMenu}>
            Home
          </a>
          <a href="#about" className="nav-link" onClick={closeMenu}>
            About Me
          </a>
          <a href="#skills" className="nav-link" onClick={closeMenu}>
            Skills
          </a>
          <a href="#projects" className="nav-link" onClick={closeMenu}>
            Projects
          </a>
          <a href="#contact" className="nav-link" onClick={closeMenu}>
            Contact
          </a>
          <a
            href={portfolioData.resumeViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
            onClick={closeMenu}
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
