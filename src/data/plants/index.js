import { tomato } from './tomato.js';
import { potato } from './potato.js';
import { cucumber } from './cucumber.js';
import { carrot } from './carrot.js';
import { cabbage } from './cabbage.js';

// Registry — add new plants here for easy scalability
export const PLANTS_REGISTRY = [tomato, potato, cucumber, carrot, cabbage];

export const getPlantById = (id) =>
  PLANTS_REGISTRY.find((p) => p.id === id) || null;
