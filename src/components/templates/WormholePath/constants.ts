import { SectionGate } from './types';
import type { PortfolioData } from '../shared/types';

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

const SECTION_DEFINITIONS: Array<Omit<SectionGate, 'z'>> = [
  { id: 'about', label: '01 / About', color: '#6366f1' },
  { id: 'experience', label: '02 / Experience', color: '#3b82f6' },
  { id: 'education', label: '03 / Education', color: '#10b981' },
  { id: 'skills', label: '04 / Skills', color: '#f59e0b' },
  { id: 'certifications', label: '05 / Certifications', color: '#8b5cf6' },
  { id: 'projects', label: '06 / Projects', color: '#ec4899' },
  { id: 'contact', label: '07 / Contact', color: '#06b6d4' }
];

const SECTION_GAP = 520;
const PANEL_DEPTH_SPACING = 180;
const END_BUFFER = 620;

export function getWormholeLayout(data: PortfolioData) {
  const hasSkillLevels = data.skills.some((skill) => skill.level > 0);
  const panelCounts: Record<string, number> = {
    about: data.about?.bio ? 1 : 0,
    experience: data.experience.length,
    education: data.education.length,
    skills: data.skills.length > 0 ? (hasSkillLevels ? 2 : 1) : 0,
    certifications: data.certifications.length,
    projects: data.projects.length * 2,
    contact: data.contact ? 1 : 0
  };

  let cursor = -200;
  const sections = SECTION_DEFINITIONS.map((section) => {
    const panelCount = Math.max(1, panelCounts[section.id] ?? 0);
    const panelStartZ = cursor;
    const z = panelStartZ;
    cursor -= Math.max(SECTION_GAP, (panelCount - 1) * PANEL_DEPTH_SPACING + SECTION_GAP);

    return {
      ...section,
      z,
      panelStartZ,
      panelSpacing: PANEL_DEPTH_SPACING,
      panelCount
    };
  });

  const maxDepth = Math.abs(cursor) + END_BUFFER;
  const exitZ = -maxDepth + 260;
  const ringCount = Math.max(RING_COUNT, Math.ceil((maxDepth + 800) / RING_SPACING));

  return { sections, maxDepth, exitZ, ringCount };
}

