import { ThemeType } from './types';

export const THEME_COLORS = {
  cosmos: {
    bg: '#020208',
    panelBg: '#0f172a',
    text: '#ffffff',
    textMuted: '#94a3b8',
    rings: 'gray',
    sunBg: 'radial-gradient(circle, #fffbe6 0%, #f59e0b 100%)',
    sunBorder: '#fbbf24',
    sunGlow: '0 0 40px rgba(245, 158, 11, 0.4), 0 0 80px rgba(245, 158, 11, 0.13)',
    // VIVID, HIGHLY DISTINCT colors per type
    skillBg: 'linear-gradient(135deg, #ff6b00 0%, #ff9500 100%)',
    skillBorder: '#ff8c00',
    skillGlow: '0 0 14px rgba(255, 140, 0, 0.5)',
    skillColor: '#ff8c00',
    projectBg: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
    projectBorder: '#a855f7',
    projectGlow: '0 0 14px rgba(168, 85, 247, 0.5)',
    projectColor: '#a855f7',
    expBg: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
    expBorder: '#38bdf8',
    expGlow: '0 0 18px rgba(56, 189, 248, 0.5)',
    expColor: '#38bdf8',
    eduBg: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    eduBorder: '#34d399',
    eduGlow: '0 0 14px rgba(52, 211, 153, 0.4)',
    eduColor: '#34d399',
    certBg: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
    certBorder: '#f472b6',
    certGlow: '0 0 14px rgba(244, 114, 182, 0.4)',
    certColor: '#f472b6',
    trailAlpha: 0.3
  },
  paper: {
    bg: '#f0f0f0',
    panelBg: '#ffffff',
    text: '#000000',
    textMuted: '#64748b',
    rings: 'black',
    sunBg: '#f59e0b',
    sunBorder: '#b45309',
    sunGlow: 'none',
    // Vivid paper-mode colors
    skillBg: '#FF8C00',
    skillBorder: '#FF8C00',
    skillGlow: 'none',
    skillColor: '#FF8C00',
    projectBg: '#7c3aed',
    projectBorder: '#7c3aed',
    projectGlow: 'none',
    projectColor: '#7c3aed',
    expBg: '#0284c7',
    expBorder: '#0284c7',
    expGlow: 'none',
    expColor: '#0284c7',
    eduBg: '#059669',
    eduBorder: '#059669',
    eduGlow: 'none',
    eduColor: '#059669',
    certBg: '#db2777',
    certBorder: '#db2777',
    certGlow: 'none',
    certColor: '#db2777',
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
