export const WORLD_WIDTH = 4000;
export const WORLD_HEIGHT = 3000;

export const INITIAL_ZOOM = 1.0;
export const MIN_ZOOM = 0.3;
export const MAX_ZOOM = 2.5;

export const INITIAL_PAN_X = -(WORLD_WIDTH / 2); // Initial offset to center will be calculated with viewport
export const INITIAL_PAN_Y = -(WORLD_HEIGHT / 2);

export const CLUSTERS = {
  identity: { x: 2000, y: 1500 },
  experience: { x: 1200, y: 900 },
  education: { x: 2700, y: 850 },
  skills: { x: 800, y: 1800 },
  projects: { x: 3100, y: 1600 },
  certifications: { x: 1400, y: 2400 },
  contact: { x: 2600, y: 2500 }
};

export const NODE_SIZES = {
  identity: 80,
  experience: 48,
  education: 40,
  project: 44,
  skill: { min: 24, max: 36 },
  cert: 32,
  contact: 52
};

export const COSMOS_COLORS = {
  bg: '#060612',
  cardBg: '#0f172a',
  text: '#e2e8f0',
  textMuted: '#94a3b8',
  nodes: {
    identity: { bgCenter: '#fffbe6', bgOuter: '#f59e0b', border: '#fbbf24', shadow: '#f59e0b88' },
    experience: { bg: '#1e3a5f', border: '#3b82f6', shadow: '#3b82f644' },
    education: { bg: '#1b4332', border: '#10b981', shadow: '#10b98144' },
    project: { bg: '#2d1b69', border: '#8b5cf6', shadow: '#8b5cf644' },
    skill: { bg: '#1a0a00', border: '#f59e0b', shadow: '#f59e0b33' },
    cert: { bg: '#1a1a2e', border: '#6366f1', shadow: '#6366f133' },
    contact: { bg: '#1a0020', border: '#ec4899', shadow: '#ec489944' }
  },
  lines: {
    experience: '#3b82f6',
    contact: '#ec4899',
    skill: '#f59e0b'
  }
};

export const PAPER_COLORS = {
  bg: '#fdfbf7',
  cardBg: '#ffffff',
  text: '#1a1a1a',
  textMuted: '#666666',
  nodes: {
    border: '#333333',
    bg: '#ffffff'
  },
  lines: {
    default: '#333333'
  }
};
