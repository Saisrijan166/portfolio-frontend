import type { PortfolioData } from '../shared/types';

export interface EditorialScrollProps {
  data: PortfolioData;
  isPreview?: boolean;
}

export interface EditorialThemeTokens {
  bgMain: string;
  bgSide: string;
  textMain: string;
  textMuted: string;
  accent: string;
  hoverAccent: string;
  borderCol: string;
  accentBg: string;
  resumeHoverText: string;
}

export interface EditorialSectionConfig {
  id: string;
  label: string;
  hasData: boolean;
}

export interface EditorialDataProps {
  data: PortfolioData;
  isPreview?: boolean;
  tokens: EditorialThemeTokens;
}

export interface SectionPlaceholderProps {
  title: string;
  desc: string;
  tokens: EditorialThemeTokens;
}
