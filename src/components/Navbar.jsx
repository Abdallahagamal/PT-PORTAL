import React, { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <>
      <nav>
        <div className="logo">Atlantis<span></span></div>

        {/* Desktop links */}
        <ul className="nav-links">
          <li><a href="#method" onClick={(e) => { e.preventDefault(); scrollTo('method'); }}>Method</a></li>
          <li><a href="#results" onClick={(e) => { e.preventDefault(); scrollTo('results'); }}>Results</a></li>
          <li><a href="#coach" onClick={(e) => { e.preventDefault(); scrollTo('coach'); }}>Coach</a></li>
          <li><a href="#start" onClick={(e) => { e.preventDefault(); scrollTo('start'); }}>Program</a></li>
        </ul>

        {/* Desktop CTA */}
        <button className="nav-cta" onClick={() => scrollTo('start')}>
          Start Now
        </button>

        {/* Mobile hamburger */}
        <button
          className={`nav-hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* Mobile slide-down menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <a href="#method" onClick={(e) => { e.preventDefault(); scrollTo('method'); }}>Method</a>
        <a href="#results" onClick={(e) => { e.preventDefault(); scrollTo('results'); }}>Results</a>
        <a href="#coach" onClick={(e) => { e.preventDefault(); scrollTo('coach'); }}>Coach</a>
        <a href="#start" onClick={(e) => { e.preventDefault(); scrollTo('start'); }}>Program</a>
        <button className="mobile-cta" onClick={() => scrollTo('start')}>
          Start Now
        </button>
      </div>
    </>
  );
}
