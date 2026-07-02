import React from 'react';
import heroBgImage from "../assets/image.png";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url('${heroBgImage}')` }}></div>
      <div className="hero-overlay"></div>
      <div className="hero-grain"></div>

      {/* Liquid Blobs */}
      <div 
        className="blob" 
        style={{ 
          width: '420px', 
          height: '420px', 
          background: 'var(--crimson)', 
          top: '-8%', 
          left: '-6%', 
          animation: 'drift1 16s ease-in-out infinite' 
        }}
      ></div>
      <div 
        className="blob" 
        style={{ 
          width: '300px', 
          height: '300px', 
          background: 'var(--ember)', 
          bottom: '-10%', 
          left: '22%', 
          animation: 'drift2 20s ease-in-out infinite' 
        }}
      ></div>

      <div className="hero-content">
        <div className="eyebrow">
          <span className="line"></span> COACHING FOR THE UNCOMPROMISING
        </div>
        <h1 className="display">
          BECOME<br /> <span className="accent">UNBREAKABLE.</span>
        </h1>
        <p className="hero-sub">
Every rep. Every drop of sweat. Every sacrifice.
Build the strength, discipline, and confidence that lasts a lifetime.        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => document.getElementById('start')?.scrollIntoView({ behavior: 'smooth' })}>
            Start Your Program
          </button>
          <button className="btn-ghost" onClick={() => document.getElementById('method')?.scrollIntoView({ behavior: 'smooth' })}>
            <span className="circ">▶</span> Watch the method
          </button>
        </div>
      </div>

      <div className="hero-stat-card">
        <div className="stat-num"><span className="mono">4+</span></div>
        <div className="stat-label">Years of Experience</div>
      </div>

      <div className="scroll-cue mono">
        <div className="stick"></div> Scroll
      </div>
    </section>
  );
}
