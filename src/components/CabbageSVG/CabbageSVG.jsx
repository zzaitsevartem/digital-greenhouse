import React from 'react';
import './CabbageSVG.css';

/**
 * CabbageSVG — outline-only cabbage silhouette that fills top→bottom
 * based on growthPercent (0–100).
 * resultFlash: 'positive' | 'negative' | null — brief color flash after evaluation
 */
const CabbageSVG = ({ growthPercent = 0, resultFlash = null }) => {
  const VH = 240;
  const fillHeight = (Math.max(0, Math.min(100, growthPercent)) / 100) * VH;

  const cabbageBodyPath =
    'M100,185 C55,185 25,160 25,130 C25,100 50,80 100,75 C150,80 175,100 175,130 C175,160 145,185 100,185Z';

  const leaf1 = 'M100,80 C80,60 60,55 55,65 C65,75 80,78 100,80Z';
  const leaf2 = 'M100,80 C120,60 140,55 145,65 C135,75 120,78 100,80Z';
  const leaf3 = 'M100,78 C85,55 65,45 60,55 C70,65 82,73 100,78Z';
  const leaf4 = 'M100,78 C115,55 135,45 140,55 C130,65 118,73 100,78Z';

  const vein1 = 'M100,85 C100,85 100,140 100,175';
  const vein2 = 'M75,85 C75,110 78,145 90,175';
  const vein3 = 'M125,85 C125,110 122,145 110,175';

  const flashClass = resultFlash
    ? resultFlash === 'positive'
      ? 'cabbage-flash-positive'
      : 'cabbage-flash-negative'
    : '';

  return (
    <div className={`cabbage-svg-wrapper ${flashClass}`}>
      <svg
        viewBox="0 0 200 240"
        xmlns="http://www.w3.org/2000/svg"
        className="cabbage-svg"
        aria-label={`Капуста выросла на ${Math.round(growthPercent)}%`}
      >
        <defs>
          <linearGradient id="cabbageFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2ecc71" />
            <stop offset="50%" stopColor="#27ae60" />
            <stop offset="100%" stopColor="#1e8449" />
          </linearGradient>

          <radialGradient id="cabbageHighlight" cx="35%" cy="30%" r="40%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>

          <clipPath id="cabbageFillClip">
            <rect x="0" y="0" width="200" height={fillHeight} className="fill-rect" />
          </clipPath>

          <clipPath id="cabbageBodyClip">
            <path d={cabbageBodyPath} />
          </clipPath>
        </defs>

        {/* FILLED LAYER */}
        <g clipPath="url(#cabbageFillClip)">
          <path d={cabbageBodyPath} fill="url(#cabbageFillGrad)" />
          <path d={cabbageBodyPath} fill="url(#cabbageHighlight)" clipPath="url(#cabbageBodyClip)" />
          <path d={leaf1} fill="#27ae60" opacity="0.4" />
          <path d={leaf2} fill="#27ae60" opacity="0.4" />
          <path d={leaf3} fill="#27ae60" opacity="0.3" />
          <path d={leaf4} fill="#27ae60" opacity="0.3" />
          <path d={vein1} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="2" />
          <path d={vein2} fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="1.5" />
          <path d={vein3} fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="1.5" />
        </g>

        {/* OUTLINE LAYER */}
        <path
          d={cabbageBodyPath}
          fill="none"
          stroke="#27ae60"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d={leaf1} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf2} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf3} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf4} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={vein1} fill="none" stroke="rgba(39,174,96,0.2)" strokeWidth="1.5" />
        <path d={vein2} fill="none" stroke="rgba(39,174,96,0.15)" strokeWidth="1" />
        <path d={vein3} fill="none" stroke="rgba(39,174,96,0.15)" strokeWidth="1" />
      </svg>

      <div className="cabbage-growth-badge">
        <span className="cabbage-growth-pct">{Math.round(growthPercent)}%</span>
        <span className="cabbage-growth-label">рост</span>
      </div>
    </div>
  );
};

export default CabbageSVG;
