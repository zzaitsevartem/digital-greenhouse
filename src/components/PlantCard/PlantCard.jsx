import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PlantCard.css';

/**
 * PlantCard — card for the main page grid.
 * Easily reusable for any plant in the PLANTS_REGISTRY.
 */
const PlantCard = ({ plant }) => {
  const navigate = useNavigate();

  return (
    <button
      className="plant-card"
      onClick={() => navigate(`/plant/${plant.id}`)}
      aria-label={`Открыть симулятор: ${plant.name}`}
      id={`plant-card-${plant.id}`}
      style={{
        '--card-color': plant.color,
        '--card-color-secondary': plant.colorSecondary,
        '--card-color-accent': plant.colorAccent,
      }}
    >
      {/* Glow halo */}
      <div className="plant-card-halo" />

      {/* Icon */}
      <div className="plant-card-emoji">{plant.emoji}</div>

      {/* Name & description */}
      <div className="plant-card-body">
        <h2 className="plant-card-name">{plant.name}</h2>
        <p className="plant-card-desc">{plant.description}</p>
      </div>

      {/* Parameters count */}
      <div className="plant-card-meta">
        <span className="plant-card-params">
          {plant.parameters.length} параметров
        </span>
        <span className="plant-card-arrow">→</span>
      </div>

      {/* Decorative corner */}
      <div className="plant-card-corner" />
    </button>
  );
};

export default PlantCard;
