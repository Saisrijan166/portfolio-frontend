import { PortfolioData } from '../../shared/types';

export type PolaroidType = 'identity' | 'experience' | 'education' | 'skill-group' | 'project' | 'certification' | 'contact';

export interface PolaroidContentIdentity {
  name: string | null;
  roleTitle: string | null;
  bio: string | null;
}

export interface PolaroidContentExperience {
  roleTitle: string;
  company: string;
  yearRange: string;
  responsibilities: string[];
}

export interface PolaroidContentEducation {
  degree: string;
  institute: string;
  duration: string;
  scoreLabel?: string;
  scoreValue?: string;
}

export interface PolaroidContentProject {
  name: string;
  year: string;
  liveLink?: string;
  overview: string;
  techStack: string[];
}

export interface PolaroidContentSkillGroup {
  category: string;
  skills: { name: string, level: number }[];
}

export interface PolaroidContentCertification {
  title: string;
  issuer: string;
  issuedOn: string;
}

export interface PolaroidContentContact {
  email: string | null;
  github: string | null;
  linkedin: string | null;
  resumeAvailable: boolean;
}

export type PolaroidContent = 
  | PolaroidContentIdentity
  | PolaroidContentExperience
  | PolaroidContentEducation
  | PolaroidContentProject
  | PolaroidContentSkillGroup
  | PolaroidContentCertification
  | PolaroidContentContact;

export interface PolaroidItem {
  id: string;
  type: PolaroidType;
  title: string;
  subtitle: string;
  content: PolaroidContent;
  photoDate: string;
  accentColor: string;
}
