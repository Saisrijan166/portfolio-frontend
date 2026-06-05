import { PortfolioData } from '../../shared/types';

export type PolaroidType = 'identity' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'contact';

export interface PolaroidContentIdentity {
  name: string;
  roleTitle: string;
  bio: string | null;
}

export interface PolaroidContentExperience {
  items: Array<{
    roleTitle: string;
    company: string;
    yearRange: string;
    responsibilities: string[];
  }>;
}

export interface PolaroidContentEducation {
  items: Array<{
    degree: string;
    institute: string;
    duration: string;
    scoreLabel?: string;
    scoreValue?: string;
  }>;
}

export interface PolaroidContentProjects {
  items: Array<{
    name: string;
    year: string;
    liveLink?: string;
    overview: string;
    techStack: string[];
  }>;
}

export interface PolaroidContentSkills {
  groups: Array<{
    category: string;
    skills: { name: string; level: number }[];
  }>;
}

export interface PolaroidContentCertifications {
  items: Array<{
    title: string;
    issuer: string;
    issuedOn: string;
  }>;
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
  | PolaroidContentProjects
  | PolaroidContentSkills
  | PolaroidContentCertifications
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
