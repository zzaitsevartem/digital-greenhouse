import React from 'react';
import './CucumberSVG.css';

/**
 * CucumberSVG — outline-only cucumber silhouette that fills top→bottom
 * based on growthPercent (0–100).
 * resultFlash: 'positive' | 'negative' | null — brief color flash after evaluation
 */
const CucumberSVG = ({ growthPercent = 0, resultFlash = null }) => {
  const VH = 240;
  const fillHeight = (Math.max(0, Math.min(100, growthPercent)) / 100) * VH;

  const cucumberBodyPath =
    'M100,210 C70,210 45,195 35,170 C25,145 30,115 45,90 C55,70 70,55 100,50 C130,55 145,70 155,90 C170,115 175,145 165,170 C155,195 130,210 100,210Z';

  const stemPath = 'M95,48 C95,38 100,25 100,18 C100,25 105,38 105,48';

  const leaf1 = 'M100,45 C90,30 72,25 68,35 C75,42 88,44 100,45Z';
  const leaf2 = 'M100,45 C110,30 128,25 132,35 C125,42 112,44 100,45Z';

  const stripe1 = 'M100,65 C100,65 85,110 100,155';
  const stripe2 = 'M100,65 C100,65 115,110 100,155';
  const stripe3 = 'M80,75 C65,105 62,140 80,170';
  const stripe4 = 'M120,75 C135,105 138,140 120,170';

  const flashClass = resultFlash
    ? resultFlash === 'positive'
      ? 'cucumber-flash-positive'
      : 'cucumber-flash-negative'
    : '';

  return (
    <div className={`cucumber-svg-wrapper ${flashClass}`}>
      <svg
        viewBox="0 0 200 240"
        xmlns="http://www.w3.org/2000/svg"
        className="cucumber-svg"
        aria-label={`Огурец вырос на ${Math.round(growthPercent)}%`}
      >
        <defs>
          <linearGradient id="cucumberFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2ecc71" />
            <stop offset="50%" stopColor="#27ae60" />
            <stop offset="100%" stopColor="#1e8449" />
          </linearGradient>

          <radialGradient id="cucumberHighlight" cx="35%" cy="30%" r="40%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>

          <clipPath id="cucumberFillClip">
            <rect x="0" y="0" width="200" height={fillHeight} className="fill-rect" />
          </clipPath>

          <clipPath id="cucumberBodyClip">
            <path d={cucumberBodyPath} />
          </clipPath>
        </defs>

        {/* FILLED LAYER */}
        <g clipPath="url(#cucumberFillClip)">
          <path d={cucumberBodyPath} fill="url(#cucumberFillGrad)" />
          <path d={cucumberBodyPath} fill="url(#cucumberHighlight)" clipPath="url(#cucumberBodyClip)" />
          <path d={stripe1} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="2" />
          <path d={stripe2} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="2" />
          <path d={stripe3} fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="1.5" />
          <path d={stripe4} fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="1.5" />
          <path d={stemPath} stroke="url(#leafGrad)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d={leaf1} fill="url(#leafGrad)" />
          <path d={leaf2} fill="url(#leafGrad)" />
        </g>

        {/* OUTLINE LAYER */}
        <path
          d={cucumberBodyPath}
          fill="none"
          stroke="#27ae60"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d={stripe1} fill="none" stroke="rgba(39,174,96,0.2)" strokeWidth="1.5" />
        <path d={stripe2} fill="none" stroke="rgba(39,174,96,0.2)" strokeWidth="1.5" />
        <path d={stripe3} fill="none" stroke="rgba(39,174,96,0.15)" strokeWidth="1" />
        <path d={stripe4} fill="none" stroke="rgba(39,174,96,0.15)" strokeWidth="1" />
        <path d={stemPath} stroke="#27ae60" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d={leaf1} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf2} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>

      <div className="cucumber-growth-badge">
        <span className="cucumber-growth-pct">{Math.round(growthPercent)}%</span>
        <span className="cucumber-growth-label">рост</span>
      </div>
    </div>
  );
};

export default CucumberSVG;
