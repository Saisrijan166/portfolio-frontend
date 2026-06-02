import type { PortfolioData } from '../shared/types';

export interface WormholeProps {
  data: PortfolioData;
  isPreview?: boolean;
}

export type ThemeType = 'cosmos' | 'paper';

export interface Particle {
  id: number;
  x: number;
  y: number;
  z: number;
}

export interface SectionGate {
  id: string;
  z: number;
  label: string;
  color: string;
}
