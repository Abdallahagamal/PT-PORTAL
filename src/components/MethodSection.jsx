import React from 'react';

export default function MethodSection() {
  return (
    <section className="section" id="method">
      <div className="section-head">
        <div>
          <div className="section-tag mono">THE ROADMAP</div>
          <h2>Engineered to break plateaus.</h2>
        </div>
        <p>Our program is built on physical laws, not trends. We systematically program load, fatigue, and recovery to guarantee progress.</p>
      </div>
      <div className="method-grid">
        <div className="method-card">
          <div className="idx">01 //</div>
          <h3>Biofeedback Integration</h3>
          <p>We analyze weekly bar speed, sleep latency, and heart rate variability to adjust load dynamically. If you're overtrained, we pivot.</p>
        </div>
        <div className="method-card">
          <div className="idx">02 //</div>
          <h3>Biomechanical Review</h3>
          <p>Submit unlimited lifting video. We break down the frame-by-frame joint angles to optimize leverages and keep you moving injury-free.</p>
        </div>
        <div className="method-card">
          <div className="idx">03 //</div>
          <h3>Undulating Periodization</h3>
          <p>Never stall on a linear progression again. We cycle volume and intensity weekly, ensuring continuous adaptation without burnout.</p>
        </div>
      </div>
    </section>
  );
}
