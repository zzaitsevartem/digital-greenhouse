import React, { useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { getPlantById } from '../data/plants/index.js';
import TomatoSVG from '../components/TomatoSVG/TomatoSVG.jsx';
import PotatoSVG from '../components/PotatoSVG/PotatoSVG.jsx';
import CucumberSVG from '../components/CucumberSVG/CucumberSVG.jsx';
import CarrotSVG from '../components/CarrotSVG/CarrotSVG.jsx';
import CabbageSVG from '../components/CabbageSVG/CabbageSVG.jsx';
import SliderControl from '../components/SliderControl/SliderControl.jsx';
import './PlantPage.css';

// Map plant ID → SVG component (add new plants here)
const PLANT_SVG_MAP = {
  tomato: TomatoSVG,
  potato: PotatoSVG,
  cucumber: CucumberSVG,
  carrot: CarrotSVG,
  cabbage: CabbageSVG,
};

const STEP = 10; // % per evaluation round

const PlantPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const plant = getPlantById(id);

  // Initial slider values — all set to mid (5)
  const initValues = () =>
    Object.fromEntries(plant.parameters.map((p) => [p.id, 5]));

  const [values, setValues] = useState(initValues);
  const [growth, setGrowth] = useState(0);           // 0–100
  const [resultStates, setResultStates] = useState({}); // per-slider: 'correct'|'wrong'|null
  const [svgFlash, setSvgFlash] = useState(null);    // 'positive'|'negative'|null
  const [history, setHistory] = useState([]);         // log of evaluations
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [alreadyCelebrated, setAlreadyCelebrated] = useState(false);
  const flashTimer = useRef(null);

  if (!plant) {
    return (
      <div className="plant-error">
        <h2>Растение не найдено</h2>
        <button onClick={() => navigate('/')}>← На главную</button>
      </div>
    );
  }

  const PlantSVG = PLANT_SVG_MAP[plant.id] || null;

  const handleSliderChange = useCallback((paramId, val) => {
    setValues((prev) => ({ ...prev, [paramId]: val }));
    // Clear result states when user starts editing again
    setResultStates({});
    setSvgFlash(null);
  }, []);

  const handleReset = () => {
    setValues(initValues());
    setGrowth(0);
    setResultStates({});
    setSvgFlash(null);
    setHistory([]);
    setAlreadyCelebrated(false);
    if (flashTimer.current) clearTimeout(flashTimer.current);
  };

  const handleEvaluate = async () => {
    if (isEvaluating) return;
    setIsEvaluating(true);

    // Check each parameter
    const states = {};
    let correctCount = 0;
    plant.parameters.forEach((p) => {
      const diff = Math.abs(values[p.id] - p.optimal);
      const isCorrect = diff <= p.tolerance;
      states[p.id] = isCorrect ? 'correct' : 'wrong';
      if (isCorrect) correctCount++;
    });

    const total = plant.parameters.length;
    const allCorrect = correctCount === total;
    const mostCorrect = correctCount >= Math.ceil(total * 0.75);

    setResultStates(states);

    // Determine growth delta
    let delta = 0;
    if (allCorrect) {
      delta = +STEP;
    } else if (mostCorrect) {
      delta = +Math.round(STEP * (correctCount / total));
    } else {
      delta = -STEP;
    }

    const newGrowth = Math.max(0, Math.min(100, growth + delta));

    // Flash animation
    const flashType = delta > 0 ? 'positive' : 'negative';
    setSvgFlash(flashType);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setSvgFlash(null), 1100);

    // Log entry
    const logEntry = {
      round: history.length + 1,
      correctCount,
      total,
      delta,
      growth: newGrowth,
      timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setHistory((prev) => [logEntry, ...prev].slice(0, 10));

    setGrowth(newGrowth);
    setIsEvaluating(false);

    // Check if fully grown (100%) and not yet celebrated
    if (newGrowth >= 100 && !alreadyCelebrated) {
      setAlreadyCelebrated(true);
      setTimeout(() => {
        Swal.fire({
          title: '🎉 Урожай собран!',
          html: `
            <div style="font-family: Inter, sans-serif; color: #f0f6fc;">
              <div style="font-size: 4rem; margin-bottom: 12px;">${plant.emoji}</div>
              <p style="font-size: 1rem; color: rgba(240,246,252,0.7); line-height: 1.6; margin: 0;">
                Ты вырастил идеальн${plant.id === 'cabbage' ? 'ую капусту' : plant.id === 'carrot' ? 'ую морковь' : plant.id === 'potato' ? 'ый картофель' : plant.id === 'cucumber' ? 'ый огурец' : 'ый томат'}!<br>
                Все условия были выдержаны безупречно.<br>
                <strong style="color: ${plant.color};">Поздравляем с урожаем!</strong>
              </p>
            </div>
          `,
          background: '#161b22',
          color: '#f0f6fc',
          confirmButtonColor: plant.color,
          confirmButtonText: '🌱 Начать заново',
          showCancelButton: true,
          cancelButtonText: 'Продолжить',
          cancelButtonColor: 'rgba(255,255,255,0.1)',
          customClass: {
            popup: 'swal-greenhouse-popup',
            confirmButton: 'swal-greenhouse-confirm',
          },
          allowOutsideClick: false,
        }).then((result) => {
          if (result.isConfirmed) handleReset();
        });
      }, 600);
    }
  };

  const correctCount = Object.values(resultStates).filter((s) => s === 'correct').length;
  const hasEvaluated = Object.keys(resultStates).length > 0;

  return (
    <div className="plant-page" style={{ '--plant-color': plant.color, '--plant-accent': plant.colorAccent }}>

      {/* Top nav */}
      <nav className="plant-nav">
        <button className="plant-back-btn" onClick={() => navigate('/')} aria-label="Назад">
          <span className="back-arrow">←</span>
          <span>Теплица</span>
        </button>
        <div className="plant-nav-badge">
          <span>{plant.emoji}</span>
          <span>{plant.name}</span>
        </div>
        <button className="plant-reset-btn" onClick={handleReset} aria-label="Сбросить">
          ↺ Сброс
        </button>
      </nav>

      {/* Main layout: SVG column + Sliders column */}
      <main className="plant-main">

        {/* LEFT: SVG + progress info */}
        <section className="plant-visual-col" aria-label="Визуализация роста">
          <div className="plant-visual-card">
            <div className="plant-visual-header">
              <h2 className="plant-visual-title">{plant.name}</h2>
              <p className="plant-visual-subtitle">{plant.longDescription}</p>
            </div>

            {/* SVG */}
            {PlantSVG && (
              <div className="plant-svg-area">
                <PlantSVG growthPercent={growth} resultFlash={svgFlash} />
              </div>
            )}

            {/* Progress bar */}
            <div className="plant-progress-section">
              <div className="plant-progress-label">
                <span>Прогресс роста</span>
                <span className="plant-progress-pct">{growth}%</span>
              </div>
              <div className="plant-progress-track">
                <div
                  className="plant-progress-fill"
                  style={{ width: `${growth}%` }}
                />
                {/* Milestone markers */}
                {[25, 50, 75].map((m) => (
                  <div
                    key={m}
                    className={`progress-milestone ${growth >= m ? 'reached' : ''}`}
                    style={{ left: `${m}%` }}
                    title={`${m}%`}
                  />
                ))}
              </div>
              <div className="plant-progress-steps">
                <span>0%</span>
                <span>Всход</span>
                <span>Цветение</span>
                <span>Плод</span>
                <span>100%</span>
              </div>
            </div>

            {/* Evaluation result summary */}
            {hasEvaluated && (
              <div className={`plant-eval-summary ${correctCount === plant.parameters.length ? 'all-correct' : correctCount === 0 ? 'all-wrong' : 'partial'}`}>
                <span className="eval-icon">
                  {correctCount === plant.parameters.length ? '✓' : correctCount === 0 ? '✗' : '⚡'}
                </span>
                <span>
                  {correctCount}/{plant.parameters.length} параметров верно
                </span>
              </div>
            )}

            {/* Evaluate button */}
            <button
              className="plant-evaluate-btn"
              onClick={handleEvaluate}
              disabled={isEvaluating}
              id="evaluate-btn"
              aria-label="Применить настройки и оценить рост"
            >
              <span className="evaluate-btn-icon">🌡️</span>
              <span>{isEvaluating ? 'Оценка...' : 'Применить условия'}</span>
            </button>
          </div>

          {/* History log */}
          {history.length > 0 && (
            <div className="plant-history">
              <h3 className="plant-history-title">История оценок</h3>
              <div className="history-list">
                {history.map((entry) => (
                  <div key={entry.round} className={`history-entry ${entry.delta > 0 ? 'pos' : 'neg'}`}>
                    <span className="history-round">#{entry.round}</span>
                    <span className="history-correct">{entry.correctCount}/{entry.total}</span>
                    <span className="history-delta">{entry.delta > 0 ? `+${entry.delta}` : entry.delta}%</span>
                    <span className="history-total">{entry.growth}%</span>
                    <span className="history-time">{entry.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT: Sliders */}
        <section className="plant-sliders-col" aria-label="Параметры выращивания">
          <div className="plant-sliders-header">
            <h2 className="plant-sliders-title">Параметры условий</h2>
            <p className="plant-sliders-hint">
              Настрой каждый параметр и нажми «Применить условия»
            </p>
          </div>

          <div className="plant-sliders-grid">
            {plant.parameters.map((param) => (
              <SliderControl
                key={param.id}
                param={param}
                value={values[param.id]}
                onChange={handleSliderChange}
                resultState={resultStates[param.id] || null}
              />
            ))}
          </div>

          {/* Growing Guide Section */}
          {plant.guide && (
            <div className="plant-guide-section">
              <div className="plant-guide-header">
                <h2 className="plant-guide-title">📖 {plant.guide.title}</h2>
                <p className="plant-guide-intro">{plant.guide.intro}</p>
              </div>
              <div className="plant-guide-content">
                {plant.guide.sections.map((section, idx) => (
                  <div key={idx} className="plant-guide-card">
                    <h3 className="guide-card-heading">{section.heading}</h3>
                    <p className="guide-card-text">{section.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default PlantPage;
