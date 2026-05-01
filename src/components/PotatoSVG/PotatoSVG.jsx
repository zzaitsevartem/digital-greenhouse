import React from 'react';
import './PotatoSVG.css';

/**
 * PotatoSVG — outline-only potato silhouette that fills top→bottom
 * based on growthPercent (0–100).
 * resultFlash: 'positive' | 'negative' | null — brief color flash after evaluation
 */
const PotatoSVG = ({ growthPercent = 0, resultFlash = null }) => {
  const VH = 240;
  const fillHeight = (Math.max(0, Math.min(100, growthPercent)) / 100) * VH;

  const potatoBodyPath =
    'M100,200 C60,200 25,170 25,140 C25,110 50,75 100,70 C150,75 175,110 175,140 C175,170 140,200 100,200Z';

  const eye1 = 'M85,140 C85,137 87,135 90,135 C93,135 95,137 95,140 C95,143 93,145 90,145 C87,145 85,143 85,140Z';
  const eye2 = 'M105,135 C105,132 107,130 110,130 C113,130 115,132 115,135 C115,138 113,140 110,140 C107,140 105,138 105,135Z';
  const eye3 = 'M125,145 C125,142 127,140 130,140 C133,140 135,142 135,145 C135,148 133,150 130,150 C127,150 125,148 125,145Z';

  const root1 = 'M70,195 C60,210 50,225 45,235';
  const root2 = 'M100,202 C100,215 98,225 95,235';
  const root3 = 'M130,195 C140,210 150,225 155,235';

  const flashClass = resultFlash
    ? resultFlash === 'positive'
      ? 'potato-flash-positive'
      : 'potato-flash-negative'
    : '';

  return (
    <div className={`potato-svg-wrapper ${flashClass}`}>
      <svg
        viewBox="0 0 200 240"
        xmlns="http://www.w3.org/2000/svg"
        className="potato-svg"
        aria-label={`Картофель вырос на ${Math.round(growthPercent)}%`}
      >
        <defs>
          <linearGradient id="potatoFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4a574" />
            <stop offset="50%" stopColor="#8d6e63" />
            <stop offset="100%" stopColor="#6d4c41" />
          </linearGradient>

          <radialGradient id="potatoHighlight" cx="35%" cy="30%" r="40%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>

          <clipPath id="potatoFillClip">
            <rect x="0" y="0" width="200" height={fillHeight} className="fill-rect" />
          </clipPath>

          <clipPath id="potatoBodyClip">
            <path d={potatoBodyPath} />
          </clipPath>
        </defs>

        {/* FILLED LAYER */}
        <g clipPath="url(#potatoFillClip)">
          <path d={potatoBodyPath} fill="url(#potatoFillGrad)" />
          <path d={potatoBodyPath} fill="url(#potatoHighlight)" clipPath="url(#potatoBodyClip)" />
          <path d={eye1} fill="#6d4c41" opacity="0.4" />
          <path d={eye2} fill="#6d4c41" opacity="0.4" />
          <path d={eye3} fill="#6d4c41" opacity="0.4" />
          <path d={root1} stroke="#8d6e63" strokeWidth="2" fill="none" />
          <path d={root2} stroke="#8d6e63" strokeWidth="2" fill="none" />
          <path d={root3} stroke="#8d6e63" strokeWidth="2" fill="none" />
        </g>

        {/* OUTLINE LAYER */}
        <path
          d={potatoBodyPath}
          fill="none"
          stroke="#8d6e63"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d={eye1} fill="none" stroke="#6d4c41" strokeWidth="1.5" />
        <path d={eye2} fill="none" stroke="#6d4c41" strokeWidth="1.5" />
        <path d={eye3} fill="none" stroke="#6d4c41" strokeWidth="1.5" />
        <path d={root1} stroke="#6d4c41" strokeWidth="1.5" fill="none" />
        <path d={root2} stroke="#6d4c41" strokeWidth="1.5" fill="none" />
        <path d={root3} stroke="#6d4c41" strokeWidth="1.5" fill="none" />
      </svg>

      <div className="potato-growth-badge">
        <span className="potato-growth-pct">{Math.round(growthPercent)}%</span>
        <span className="potato-growth-label">рост</span>
      </div>
    </div>
  );
};

export default PotatoSVG;
