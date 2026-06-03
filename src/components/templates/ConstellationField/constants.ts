export const WORLD_WIDTH = 4000;
export const WORLD_HEIGHT = 3000;

export const INITIAL_ZOOM = 1.0;
export const MIN_ZOOM = 0.3;
export const MAX_ZOOM = 2.5;
export const WHEEL_ZOOM_SPEED = 0.00045;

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
    identity: '#fbbf24',
    experience: '#3b82f6',
    education: '#10b981',
    project: '#8b5cf6',
    skill: '#f59e0b',
    cert: '#6366f1',
    contact: '#ec4899'
  }
};

export const SECTION_COLORS = {
  identity: '#f59e0b',
  experience: '#3b82f6',
  education: '#10b981',
  project: '#8b5cf6',
  skill: '#f97316',
  cert: '#6366f1',
  contact: '#ec4899'
};

export const PAPER_COLORS = {
  bg: '#fdfbf7',
  cardBg: '#ffffff',
  text: '#1a1a1a',
  textMuted: '#666666',
  nodes: {
    identity: { bgCenter: '#fff7cc', bgOuter: '#f59e0b', border: '#b45309', shadow: '#f59e0b33' },
    experience: { bg: '#eff6ff', border: '#2563eb', shadow: '#3b82f633' },
    education: { bg: '#ecfdf5', border: '#059669', shadow: '#10b98133' },
    project: { bg: '#f5f3ff', border: '#7c3aed', shadow: '#8b5cf633' },
    skill: { bg: '#fff7ed', border: '#ea580c', shadow: '#f9731633' },
    cert: { bg: '#eef2ff', border: '#4f46e5', shadow: '#6366f133' },
    contact: { bg: '#fdf2f8', border: '#db2777', shadow: '#ec489933' }
  },
  lines: {
    identity: '#b45309',
    experience: '#2563eb',
    education: '#059669',
    project: '#7c3aed',
    skill: '#ea580c',
    cert: '#4f46e5',
    contact: '#db2777'
  }
};
