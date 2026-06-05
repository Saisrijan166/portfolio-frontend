import type { PortfolioData } from '../shared/types';

export interface CassettePortfolioProps {
  data: PortfolioData;
  isPreview?: boolean;
}

export interface CassetteThemeTokens {
  bg: string;
  bgShell: string;
  bgCard: string;
  bgLabel: string;
  text: string;
  textMuted: string;
  textFaint: string;
  accent: string;
  accentText: string;
  border: string;
  borderStrong: string;
  stripe: string;
  reel: string;
  reelCenter: string;
  trackLine: string;
}

export interface CassetteSectionConfig {
  id: string;
  label: string;
  side: string;
  hasData: boolean;
}

export interface CassetteDataProps {
  data: PortfolioData;
  isPreview?: boolean;
  tokens: CassetteThemeTokens;
}

export interface CassettePlaceholderProps {
  label: string;
  tokens: CassetteThemeTokens;
}
