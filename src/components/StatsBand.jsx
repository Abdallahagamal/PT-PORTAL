import React from 'react';

export default function StatsBand() {
  return (
    <section className="stats-band" id="results">
      <div className="stat-block">
        <div className="num">92<span>%</span></div>
        <div className="lbl">Client PR rate within 12 weeks</div>
      </div>
      <div className="stat-block">
        <div className="num">150<span>+</span></div>
        <div className="lbl">Active lifters worldwide</div>
      </div>
      <div className="stat-block">
        <div className="num">38<span>k</span></div>
        <div className="lbl">Tons of total volume logged</div>
      </div>
      <div className="stat-block">
        <div className="num">100<span>%</span></div>
        <div className="lbl">Dedicated custom programming</div>
      </div>
    </section>
  );
}
