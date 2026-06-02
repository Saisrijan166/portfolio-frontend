import type { ReactNode, RefObject } from 'react';
import type { PortfolioData } from '../shared/types';

export interface SpatialCardProps {
  data: PortfolioData;
  isPreview?: boolean;
}

export interface SpatialTokens {
  pageBg: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  accentText: string;
  hoverAccentText: string;
  accentBg: string;
  accentBorder: string;
  tagBg: string;
  tagText: string;
  pillBg: string;
  pillBorder: string;
  divider: string;
  timelineDot: string;
  timelineLine: string;
  hoverCard: string;
  btnPrimary: string;
  scrollbarThumb: string;
  ambientA: string;
  ambientB: string;
  navDotActive: string;
  navDot: string;
  gridDotColor: string;
  timelineRing: string;
}

export interface SpatialSectionConfig {
  title: string;
  emoji: string;
  hasData: boolean;
}

export interface CardProps {
  index: number;
  title: string;
  emoji: string;
  hasData: boolean;
  children: ReactNode;
  tokens: SpatialTokens;
  isPreview?: boolean;
}

export interface SpatialDataProps {
  data: PortfolioData;
  isPreview?: boolean;
  tokens: SpatialTokens;
}

export interface DotNavigationProps {
  activeIndex: number;
  onScrollTo: (index: number) => void;
  sections: SpatialSectionConfig[];
  tokens: SpatialTokens;
}

export interface CardsRailProps extends SpatialDataProps {
  scrollRef: RefObject<HTMLDivElement | null>;
}
