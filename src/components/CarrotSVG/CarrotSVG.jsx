import React from 'react';
import './CarrotSVG.css';

/**
 * CarrotSVG — outline-only carrot silhouette that fills top→bottom
 * based on growthPercent (0–100).
 * resultFlash: 'positive' | 'negative' | null — brief color flash after evaluation
 */
const CarrotSVG = ({ growthPercent = 0, resultFlash = null }) => {
  const VH = 240;
  const fillHeight = (Math.max(0, Math.min(100, growthPercent)) / 100) * VH;

  const carrotBodyPath =
    'M100,220 C75,220 55,200 45,170 C35,140 40,105 55,80 C70,60 85,50 100,48 C115,50 130,60 145,80 C160,105 165,140 155,170 C145,200 125,220 100,220Z';

  const topPath = 'M100,48 C100,35 105,25 110,18 C105,22 100,30 100,48 C100,30 95,22 90,18 C95,25 100,35 100,48Z';

  const leaf1 = 'M100,45 C85,25 65,15 55,20 C65,30 80,38 100,45Z';
  const leaf2 = 'M100,45 C115,25 135,15 145,20 C135,30 120,38 100,45Z';
  const leaf3 = 'M100,42 C92,20 75,8 68,15 C78,25 88,35 100,42Z';
  const leaf4 = 'M100,42 C108,20 125,8 132,15 C122,25 112,35 100,42Z';

  const flashClass = resultFlash
    ? resultFlash === 'positive'
      ? 'carrot-flash-positive'
      : 'carrot-flash-negative'
    : '';

  return (
    <div className={`carrot-svg-wrapper ${flashClass}`}>
      <svg
        viewBox="0 0 200 240"
        xmlns="http://www.w3.org/2000/svg"
        className="carrot-svg"
        aria-label={`Морковь выросла на ${Math.round(growthPercent)}%`}
      >
        <defs>
          <linearGradient id="carrotFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f39c12" />
            <stop offset="50%" stopColor="#e67e22" />
            <stop offset="100%" stopColor="#d35400" />
          </linearGradient>

          <radialGradient id="carrotHighlight" cx="35%" cy="30%" r="40%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>

          <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#52c234" />
            <stop offset="100%" stopColor="#1e8449" />
          </linearGradient>

          <clipPath id="carrotFillClip">
            <rect x="0" y="0" width="200" height={fillHeight} className="fill-rect" />
          </clipPath>

          <clipPath id="carrotBodyClip">
            <path d={carrotBodyPath} />
          </clipPath>
        </defs>

        {/* FILLED LAYER */}
        <g clipPath="url(#carrotFillClip)">
          <path d={carrotBodyPath} fill="url(#carrotFillGrad)" />
          <path d={carrotBodyPath} fill="url(#carrotHighlight)" clipPath="url(#carrotBodyClip)" />
          <path d={topPath} fill="#e67e22" opacity="0.3" />
          <path d={leaf1} fill="url(#leafGrad)" />
          <path d={leaf2} fill="url(#leafGrad)" />
          <path d={leaf3} fill="url(#leafGrad)" />
          <path d={leaf4} fill="url(#leafGrad)" />
        </g>

        {/* OUTLINE LAYER */}
        <path
          d={carrotBodyPath}
          fill="none"
          stroke="#e67e22"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d={topPath} stroke="#e67e22" strokeWidth="2" fill="none" strokeLinejoin="round" />
        <path d={leaf1} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf2} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf3} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf4} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>

      <div className="carrot-growth-badge">
        <span className="carrot-growth-pct">{Math.round(growthPercent)}%</span>
        <span className="carrot-growth-label">рост</span>
      </div>
    </div>
  );
};

export default CarrotSVG;
