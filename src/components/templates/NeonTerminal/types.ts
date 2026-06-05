import type { PortfolioData } from '../shared/types';

export interface NeonTerminalProps {
  data: PortfolioData;
  isPreview?: boolean;
}

export interface NeonThemeTokens {
  bg: string;
  bgPanel: string;
  bgCard: string;
  text: string;
  textDim: string;
  textFaint: string;
  accent: string;
  accentDim: string;
  accentGlow: string;
  border: string;
  borderAccent: string;
  scanline: string;
}

export interface NeonSectionConfig {
  id: string;
  label: string;
  cmd: string;
  hasData: boolean;
}

export interface NeonDataProps {
  data: PortfolioData;
  isPreview?: boolean;
  tokens: NeonThemeTokens;
}

export interface NeonPlaceholderProps {
  cmd: string;
  desc: string;
  tokens: NeonThemeTokens;
}
