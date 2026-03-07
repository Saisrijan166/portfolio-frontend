// src/lib/portfolio.types.ts

export interface PortfolioResponse {
    username: string;
    profile: ProfileDto | null;
    projects: ProjectDto[];
    experiences: ExperienceDto[];
    skills: SkillDto[];
    educations: EducationDto[];
    resume: ResumeDto | null;
    contact: ContactDto | null;
}

export interface ProfileDto {
    id?: number;
    name: string | null;           // was: fullName
    roleTitle: string | null;      // was: role
    bio: string | null;            // was: aboutMe
    image: string | null;          // was: avatarUrl
    location: string | null;       // new - exists in backend
    availability: string | null;   // new - exists in backend
    experienceYears: string | null;// new - exists in backend

    // Arrays
    about?: string[] | null;
    principles?: PrincipleDto[] | null;

    // OS Profile
    osName?: string | null;
    accountType?: string | null;
    access?: string | null;
    roleDescription?: string | null;

    // NOTE: githubUrl, linkedinUrl, twitterUrl do NOT exist in backend Profile entity
    // Those belong in Contact if needed, or add them to the Profile entity
}

export interface PrincipleDto {
    title: string;
    description: string;
}

export interface ProjectDto {
    id?: number;
    name: string;
    type: string;
    status: string;
    year: string;
    overview: string;
    techStack: string[];
    liveLink?: string;
    sourceLink?: string;
    pdfLink?: string;
    mediaVideo?: string;
    screenshots?: string[];
    research: boolean;             // backend: isResearch → serialized as "research"
    deleted?: boolean;
}

export interface ExperienceDto {
    id?: number;
    company: string;
    roleTitle: string;
    duration: string;
    startYear: number;
    endYear: number;
    current: boolean;              // backend: isCurrent → serialized as "current"
    responsibilities: string[];
    achievements?: string[];
    skills: string[];
    academic: boolean;             // backend: isAcademic → serialized as "academic"
    level?: string | null;
    institute?: string | null;
    location?: string | null;
    degree?: string | null;
    scoreLabel?: string | null;
    scoreValue?: string | null;
    deleted?: boolean;
}

export interface SkillDto {
    id?: number;
    domain: string;
    name: string;
    // ✅ FIX: Backend stores/returns level as String ("0","1","2","3","4")
    // We keep number in frontend but must parse on receipt
    level: number;
    isMetaSkill: boolean;          // backend: isMetaSkill → serialized as "metaSkill"
    metaDescription?: string | null;
}

export interface EducationDto {
    id?: number;
    level: string;
    institute: string;
    location: string;
    degree: string;
    scoreLabel: string;
    scoreValue: string;
    duration: string;
    deleted?: boolean;
}

export interface ResumeDto {
    resumeUrl: string;
    lastUpdated?: string;
}

export interface ContactLinkDto {
    label: string;
    url: string;
}

export interface ContactDto {
    primaryEmail: string;
    professionalLinks: ContactLinkDto[];
    socialLinks: ContactLinkDto[];
}