import { ThemeType } from './types';

export const THEME_COLORS = {
  cosmos: {
    bg: '#020208',
    panelBg: '#0f172a',
    text: '#ffffff',
    textMuted: '#94a3b8',
    rings: 'rgba(255, 255, 255, 0.06)',
    sunBg: 'radial-gradient(circle, #fffbe6 0%, #f59e0b 100%)',
    sunBorder: '#fbbf24',
    sunGlow: '0 0 40px rgba(245, 158, 11, 0.4), 0 0 80px rgba(245, 158, 11, 0.13)',
    skillBg: '#1a0a00',
    skillBorder: '#f59e0b',
    skillGlow: '0 0 10px rgba(245, 158, 11, 0.27)',
    projectBg: '#2d1b69',
    projectBorder: '#8b5cf6',
    projectGlow: '0 0 14px rgba(139, 92, 246, 0.27)',
    expBg: '#1e3a5f',
    expBorder: '#3b82f6',
    expGlow: '0 0 18px rgba(59, 130, 246, 0.27)',
    eduBg: '#0f2027',
    eduBorder: '#14b8a6',
    certBg: '#1a1a2e',
    certBorder: '#6366f1',
    trailAlpha: 0.3
  },
  paper: {
    bg: '#f0f0f0',
    panelBg: '#ffffff',
    text: '#000000',
    textMuted: '#64748b',
    rings: 'rgba(0, 0, 0, 0.08)',
    sunBg: '#f59e0b',
    sunBorder: '#b45309',
    sunGlow: 'none',
    skillBg: '#fef3c7',
    skillBorder: '#b45309',
    skillGlow: 'none',
    projectBg: '#ede9fe',
    projectBorder: '#7c3aed',
    projectGlow: 'none',
    expBg: '#dbeafe',
    expBorder: '#1d4ed8',
    expGlow: 'none',
    eduBg: '#f0fdfa', // teal-50
    eduBorder: '#14b8a6',
    certBg: '#eef2ff', // indigo-50
    certBorder: '#6366f1',
    trailAlpha: 0.1
  }
};

export const TIERS = [
  { level: 1, radiusPct: 0.18, speed: 0.4, type: 'skill' },
  { level: 2, radiusPct: 0.30, speed: 0.22, type: 'project' },
  { level: 3, radiusPct: 0.42, speed: 0.13, type: 'experience' },
  { level: 4, radiusPct: 0.54, speed: 0.07, type: 'education' },
];

export const MAX_TRAIL_LENGTH = 60;
