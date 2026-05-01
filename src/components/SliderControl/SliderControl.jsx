import React, { useState } from 'react';
import './SliderControl.css';

/**
 * SliderControl — a parameter slider with tick marks (1–10).
 * Shows the value and icon; correctness is NOT shown here.
 * resultState: 'correct' | 'wrong' | null — visual feedback after apply
 */
const SliderControl = ({ param, value, onChange, resultState = null }) => {
  const [tooltip, setTooltip] = useState(false);

  const ticks = Array.from({ length: 10 }, (_, i) => i + 1);

  const sliderClass = resultState
    ? resultState === 'correct'
      ? 'slider-correct'
      : 'slider-wrong'
    : '';

  return (
    <div className={`slider-control ${sliderClass}`}>
      {/* Header */}
      <div className="slider-header">
        <div className="slider-label-group">
          <span className="slider-icon">{param.icon}</span>
          <div className="slider-label-text">
            <span className="slider-label">{param.label}</span>
            <span className="slider-unit">{param.unit}</span>
          </div>
        </div>
        <div className="slider-value-group">
          <span className="slider-value">{value}</span>
          <span className="slider-value-max">/10</span>
        </div>
        {/* Info tooltip trigger */}
        <button
          className="slider-info-btn"
          onMouseEnter={() => setTooltip(true)}
          onMouseLeave={() => setTooltip(false)}
          aria-label={`Информация о параметре ${param.label}`}
        >
          ?
          {tooltip && (
            <div className="slider-tooltip">
              <p>{param.description}</p>
            </div>
          )}
        </button>
      </div>

      {/* Track area */}
      <div className="slider-track-area">
        <input
          id={`slider-${param.id}`}
          type="range"
          min={param.min}
          max={param.max}
          step={1}
          value={value}
          onChange={(e) => onChange(param.id, Number(e.target.value))}
          className="slider-input"
          aria-label={param.label}
          aria-valuenow={value}
          aria-valuemin={param.min}
          aria-valuemax={param.max}
        />
        {/* Progress fill bar */}
        <div
          className="slider-progress"
          style={{ width: `${((value - 1) / 9) * 100}%` }}
        />
      </div>

      {/* Tick marks */}
      <div className="slider-ticks">
        {ticks.map((tick) => (
          <div
            key={tick}
            className={`slider-tick ${tick === value ? 'active' : ''} ${tick <= value ? 'filled' : ''}`}
          >
            <div className="tick-line" />
            <span className="tick-label">{tick}</span>
          </div>
        ))}
      </div>

      {/* Result state indicator */}
      {resultState && (
        <div className={`slider-result-badge ${resultState}`}>
          {resultState === 'correct' ? '✓ Правильно' : '✗ Неверно'}
        </div>
      )}
    </div>
  );
};

export default SliderControl;
