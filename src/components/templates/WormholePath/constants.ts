import { SectionGate } from './types';

export const RING_COUNT = 40;
export const RING_SPACING = 120;
export const TOTAL_LENGTH = RING_COUNT * RING_SPACING; // 4800
export const LOOP_POINT = 4200;

export const SECTION_Z_POSITIONS: SectionGate[] = [
  { id: 'about', z: -200, label: '01 / About', color: '#6366f1' },
  { id: 'experience', z: -800, label: '02 / Experience', color: '#3b82f6' },
  { id: 'education', z: -1400, label: '03 / Education', color: '#10b981' },
  { id: 'skills', z: -2000, label: '04 / Skills', color: '#f59e0b' },
  { id: 'certifications', z: -2600, label: '05 / Certifications', color: '#8b5cf6' },
  { id: 'projects', z: -3200, label: '06 / Projects', color: '#ec4899' },
  { id: 'contact', z: -3800, label: '07 / Contact', color: '#06b6d4' }
];

export const THEME_COSMOS_RINGS = [
  'rgba(99,102,241,0.15)',
  'rgba(139,92,246,0.1)',
  'rgba(59,130,246,0.12)'
];
export const THEME_PAPER_RINGS = [
  'rgba(0,0,0,0.06)'
];

export const PANEL_WIDTH = 260;
export const PANEL_PADDING = 20;
