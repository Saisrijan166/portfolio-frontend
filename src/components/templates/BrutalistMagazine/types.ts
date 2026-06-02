import type { CSSProperties, ReactNode } from 'react';
import type { PortfolioData } from '../shared/types';

export interface BrutalistMagazineProps {
  data: PortfolioData;
  isPreview?: boolean;
}

export interface BrutalistTokens {
  bg: string;
  fg: string;
  accent: string;
  muted: string;
  invBg: string;
  invFg: string;
  border: string;
  borderHv: string;
  borderXl: string;
  cssVars: CSSProperties;
}

export interface BrutalistDataProps {
  data: PortfolioData;
  isPreview?: boolean;
  tokens: BrutalistTokens;
}

export interface PlaceholderProps {
  label: string;
  inverted?: boolean;
  tokens: BrutalistTokens;
}

export interface TagProps {
  children: ReactNode;
  tokens: BrutalistTokens;
}
