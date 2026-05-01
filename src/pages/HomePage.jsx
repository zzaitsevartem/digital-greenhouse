import React from 'react';
import { useNavigate } from 'react-router-dom';
import PlantCard from '../components/PlantCard/PlantCard.jsx';
import { PLANTS_REGISTRY } from '../data/plants/index.js';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Header */}
      <header className="home-header">
        <div className="home-header-icon">🌿</div>
        <div className="home-header-text">
          <h1 className="home-title">Цифровой двойник теплицы</h1>
          <p className="home-subtitle">
            Симулятор условий выращивания растений. Управляй параметрами — получай урожай.
          </p>
        </div>
      </header>

      {/* Status bar */}
      <div className="home-status-bar">
        <div className="home-status-dot" />
        <span>Система активна · {PLANTS_REGISTRY.length} культур{PLANTS_REGISTRY.length === 1 ? 'а' : ''} доступно</span>
      </div>

      {/* Cards grid */}
      <section className="home-grid" aria-label="Список культур">
        {PLANTS_REGISTRY.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}

        {/* Placeholder card for future plants */}
        <div className="plant-card-placeholder" aria-hidden="true">
          <span className="placeholder-icon">+</span>
          <span className="placeholder-label">Скоро...</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>Тепличный модуль v1.0 · Цифровой агромониторинг</p>
      </footer>
    </div>
  );
};

export default HomePage;
