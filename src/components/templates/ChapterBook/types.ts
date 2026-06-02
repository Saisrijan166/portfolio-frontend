import type { PortfolioData } from "../shared/types";
export type { PortfolioData };

export interface ChapterBookProps {
  data: PortfolioData;
  isPreview?: boolean;
}

export type SpreadIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface PageProps {
  data: PortfolioData;
  isActive?: boolean;
  isPreview?: boolean;
}
