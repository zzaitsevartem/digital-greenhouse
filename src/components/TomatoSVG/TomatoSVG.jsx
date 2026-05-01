import React from 'react';
import './TomatoSVG.css';

/**
 * TomatoSVG — outline-only tomato silhouette that fills top→bottom
 * based on growthPercent (0–100).
 * resultFlash: 'positive' | 'negative' | null — brief color flash after evaluation
 */
const TomatoSVG = ({ growthPercent = 0, resultFlash = null }) => {
  // Viewbox height is 240. Fill rect grows from y=0 downward.
  const VH = 240;
  const fillHeight = (Math.max(0, Math.min(100, growthPercent)) / 100) * VH;

  const tomatoBodyPath =
    'M100,195 C55,195 20,165 15,130 C10,95 25,65 55,55 C60,38 75,30 100,28 C125,30 140,38 145,55 C175,65 190,95 185,130 C180,165 145,195 100,195Z';

  const stemPath = 'M96,48 C96,36 100,24 100,18 C100,24 104,36 104,48';

  const leaf1 =
    'M100,45 C90,30 72,25 68,35 C75,42 88,44 100,45Z';
  const leaf2 =
    'M100,45 C110,30 128,25 132,35 C125,42 112,44 100,45Z';
  const leaf3 =
    'M100,40 C92,24 80,15 75,22 C82,32 92,38 100,40Z';
  const leaf4 =
    'M100,40 C108,24 120,15 125,22 C118,32 108,38 100,40Z';

  // Subtle ribs on the tomato body
  const rib1 = 'M100,50 C100,50 85,100 100,195';
  const rib2 = 'M100,50 C100,50 115,100 100,195';
  const rib3 = 'M80,60 C65,90 62,140 80,185';
  const rib4 = 'M120,60 C135,90 138,140 120,185';

  const flashClass = resultFlash
    ? resultFlash === 'positive'
      ? 'tomato-flash-positive'
      : 'tomato-flash-negative'
    : '';

  return (
    <div className={`tomato-svg-wrapper ${flashClass}`}>
      <svg
        viewBox="0 0 200 240"
        xmlns="http://www.w3.org/2000/svg"
        className="tomato-svg"
        aria-label={`Томат вырос на ${Math.round(growthPercent)}%`}
      >
        <defs>
          {/* Gradient for the tomato fill */}
          <linearGradient id="tomatoFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6b6b" />
            <stop offset="50%" stopColor="#e74c3c" />
            <stop offset="100%" stopColor="#a93226" />
          </linearGradient>

          {/* Highlight overlay */}
          <radialGradient
            id="tomatoHighlight"
            cx="35%"
            cy="30%"
            r="40%"
          >
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>

          {/* Leaf gradient */}
          <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#52c234" />
            <stop offset="100%" stopColor="#1e8449" />
          </linearGradient>

          {/* Clip path: fills the tomato body from TOP downward */}
          <clipPath id="tomatoFillClip">
            <rect
              x="0"
              y="0"
              width="200"
              height={fillHeight}
              className="fill-rect"
            />
          </clipPath>

          {/* Clip path for the tomato body shape (used for highlight) */}
          <clipPath id="tomatoBodyClip">
            <path d={tomatoBodyPath} />
          </clipPath>
        </defs>

        {/* === FILLED LAYER (clipped top→bottom) === */}
        <g clipPath="url(#tomatoFillClip)">
          {/* Filled tomato body */}
          <path
            d={tomatoBodyPath}
            fill="url(#tomatoFillGrad)"
          />
          {/* Highlight on fill */}
          <path
            d={tomatoBodyPath}
            fill="url(#tomatoHighlight)"
            clipPath="url(#tomatoBodyClip)"
          />
          {/* Filled ribs (subtle) */}
          <path d={rib1} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="2.5" />
          <path d={rib2} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="2.5" />
          <path d={rib3} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
          <path d={rib4} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
          {/* Filled stem */}
          <path d={stemPath} stroke="url(#leafGrad)" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Filled leaves */}
          <path d={leaf1} fill="url(#leafGrad)" />
          <path d={leaf2} fill="url(#leafGrad)" />
          <path d={leaf3} fill="url(#leafGrad)" />
          <path d={leaf4} fill="url(#leafGrad)" />
        </g>

        {/* === OUTLINE LAYER (always visible) === */}
        {/* Tomato body outline */}
        <path
          d={tomatoBodyPath}
          fill="none"
          stroke="#e74c3c"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Rib outlines */}
        <path d={rib1} fill="none" stroke="rgba(231,76,60,0.25)" strokeWidth="1.5" />
        <path d={rib2} fill="none" stroke="rgba(231,76,60,0.25)" strokeWidth="1.5" />
        <path d={rib3} fill="none" stroke="rgba(231,76,60,0.18)" strokeWidth="1" />
        <path d={rib4} fill="none" stroke="rgba(231,76,60,0.18)" strokeWidth="1" />
        {/* Stem outline */}
        <path
          d={stemPath}
          stroke="#27ae60"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Leaf outlines */}
        <path d={leaf1} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf2} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf3} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={leaf4} fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>

      {/* Growth % badge */}
      <div className="tomato-growth-badge">
        <span className="tomato-growth-pct">{Math.round(growthPercent)}%</span>
        <span className="tomato-growth-label">рост</span>
      </div>
    </div>
  );
};

export default TomatoSVG;
