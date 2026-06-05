import type { PortfolioData } from '../shared/types';
import type { ProjectDto, ExperienceDto, SkillDto, CertificationAchievementDto } from '@/lib/portfolio.types';

export type BodyType = 'skill' | 'project' | 'experience' | 'education' | 'certification' | 'contact' | 'sun';

export interface SkillDomainData extends SkillDto {
  skills?: SkillDto[];
}

export interface OrbitalNode {
  id: string;
  type: BodyType;
  data: ProjectDto | ExperienceDto | SkillDomainData | CertificationAchievementDto | PortfolioData['identity'];
  tier: number; // 1 to 4 (0 for sun, 1.1 for moons)
  speed: number;
  radiusBase: number;
  baseAngle: number;
  label: string;
  size: number;
  hasMoons?: boolean; // for skills
  hasRings?: boolean; // for projects with > 3 techStack
  children?: OrbitalNode[]; // moons
}

export interface Position {
  x: number;
  y: number;
}

export interface RenderState {
  positions: Record<string, Position>;
  angles: Record<string, number>;
  trails: Record<string, Position[]>;
}

export type ThemeType = 'cosmos' | 'paper';
