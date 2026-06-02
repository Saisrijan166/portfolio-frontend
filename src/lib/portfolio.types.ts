import type { SystemTheme } from "@/lib/themes";

// src/lib/portfolio.types.ts

export interface PortfolioResponse {
    username: string;
    profile: PortfolioIdentityDto | null;
    about: PortfolioAboutSummaryDto | null;
    widgets: DesktopWidgetsDto | null;
    appearance: AppearanceSettingsDto | null;
    lastUpdated?: string | null;
    projectCount?: number;
    experienceCount?: number;
    certificationCount?: number;
    portfolioRating?: number | null;
    template?: string;
}

export interface PortfolioIdentityDto {
    name: string | null;
    image: string | null;
    roleTitle?: string | null;
}

export interface PortfolioAboutSummaryDto {
    name: string | null;
    roleTitle: string | null;
}

export interface DesktopWidgetsDto {
    bottomLeftPrimary: string[];
    bottomLeftSecondary: string[];
    topRight: string[];
}

export interface AppearanceSettingsDto {
    theme: SystemTheme | null;
    wallpaper: WallpaperSettingsDto | null;
    mobileWallpaper: WallpaperSettingsDto | null;
}

export interface WallpaperSettingsDto {
    kind: "image" | "3d";
    src?: string | null;
    id?: "default" | "blocks" | "cosmic-mist" | "nebulon" | null;
    isLight?: boolean | null;
}

export interface ProfileDto {
    id?: number;
    name: string | null;
    roleTitle: string | null;
    location: string | null;
    availability: string | null;
    primaryEmail?: string | null;
    professionalLinks?: ContactLinkDto[] | null;
    socialLinks?: ContactLinkDto[] | null;

    // OS Profile
    osName?: string | null;
    accountType?: string | null;
    access?: string | null;
    roleDescription?: string | null;
}

export interface TemplateDto {
    template: string;
}

export interface TemplateUpdatePayload {
    template: string;
}

export interface AboutDto {
    name: string | null;
    roleTitle: string | null;
    bio: string | null;
    image: string | null;
    location: string | null;
    availability: string | null;
    experienceYears: string | null;
    about: string[] | null;
    principles: PrincipleDto[] | null;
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
    startMonth?: number | null;
    startYear?: number | null;
    endMonth?: number | null;
    endYear?: number | null;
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
    level: number;
    metaSkill: boolean;
    metaDescription?: string | null;
}

export interface CertificationAchievementDto {
    id?: number;
    type: "certification" | "achievement";
    title: string;
    issuer?: string | null;
    issuedOn?: string | null;
    description?: string | null;
    referenceUrl?: string | null;
    imageUrl?: string | null;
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

export interface ContactMessagePayload {
    subject: string;
    message: string;
}

export interface AccountDto {
    userId: number;
    username: string;
    email: string | null;
    role: string;
    emailVerified: boolean;
    status: string;
    hasPassword: boolean;
    providers: string[];
    createdAt?: string | null;
}

export interface UsernameAvailabilityDto {
    username: string;
    available: boolean;
}

export interface FeedbackSubmitPayload {
    rating?: number;
    message?: string;
    name?: string;
}

export interface FeedbackSubmissionResponse {
    id: number;
    rating: number | null;
    message: string | null;
    updatedExisting: boolean;
    messageStored: boolean;
    createdAt: string;
    updatedAt: string;
    portfolioRating?: number | null;
}

export interface ReceivedFeedbackDto {
    id: number;
    submitterName: string;
    rating: number | null;
    message: string | null;
    submittedAt: string;
    updatedAt: string;
}

export interface ReceivedFeedbackPageDto {
    items: ReceivedFeedbackDto[];
    page: number;
    size: number;
    totalPages: number;
    totalItems: number;
    feedbackCount: number;
    averageRating: number;
}

export interface FeedbackStateDto {
    rating: number | null;
    message: string | null;
    createdAt: string | null;
    updatedAt: string | null;
}

export interface PublicFeedbackStatusDto {
    portfolio: FeedbackStateDto | null;
    platform: FeedbackStateDto | null;
}

export interface AdminFeedbackDashboardDto {
    received: ReceivedFeedbackPageDto;
    platform: FeedbackStateDto | null;
}

export type ResumeAiBulkSectionId =
    | "projects"
    | "experience"
    | "education"
    | "certifications"
    | "skills";

export interface ResumeAiBulkDeletePayload {
    sections: ResumeAiBulkSectionId[];
}

export interface ResumeAiBulkInsertPayload {
    sections: ResumeAiBulkSectionId[];
    projects?: ProjectDto[];
    experience?: ExperienceDto[];
    education?: EducationDto[];
    certifications?: CertificationAchievementDto[];
    skills?: SkillDto[];
}

export interface ResumeAiBulkSectionResult {
    section: ResumeAiBulkSectionId;
    success: boolean;
    processedCount: number;
    message: string;
}

export interface ResumeAiBulkMutationResponse {
    results: ResumeAiBulkSectionResult[];
}

// ─── Resume Parse Response ───────────────────────────────────────────────────

export interface ResumeParseResponse {
    name: string | null;
    email: string | null;
    phone: string | null;
    location: string | null;
    headline: string | null;
    summary: string | null;
    about: string[] | null;
    availability: string | null;
    experienceYears: string | null;
    skills: ParsedSkill[] | null;
    experience: ParsedExperience[] | null;
    education: ParsedEducation[] | null;
    projects: ParsedProject[] | null;
    certificationAchievements: ParsedCertificationAchievement[] | null;
    linkedinUrl: string | null;
    githubUrl: string | null;
    websiteUrl: string | null;
    otherLinks: ParsedLink[] | null;
    principles: ParsedPrinciple[] | null;
    provider: string;
}

export interface ResumeScore {
    score: number;
    suggestions: string[];
    provider: string;
}

export interface ResumeJobResponse {
    jobId: number;
    status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED" | string;
    result: ResumeParseResponse | null;
    score: ResumeScore | null;
    error: string | null;
    cached: boolean;
}

export interface ParsedExperience {
    company: string | null;
    roleTitle: string | null;
    duration: string | null;
    startMonth: number | null;
    startYear: number | null;
    endMonth: number | null;
    endYear: number | null;
    current: boolean;
    responsibilities: string[] | null;
    achievements: string[] | null;
    skills: string[] | null;
    location: string | null;
}

export interface ParsedEducation {
    level: string | null;
    institute: string | null;
    location: string | null;
    degree: string | null;
    scoreLabel: string | null;
    scoreValue: string | null;
    duration: string | null;
    startYear: number | null;
    endYear: number | null;
}

export interface ParsedSkill {
    name: string | null;
    domain: string | null;
    metaSkill: boolean;
    metaDescription: string | null;
}

export interface ParsedProject {
    name: string | null;
    type: string | null;
    status: string | null;
    year: string | null;
    overview: string | null;
    techStack: string[] | null;
    liveLink: string | null;
    sourceLink: string | null;
}

export interface ParsedLink {
    label: string;
    url: string;
}

export interface ParsedPrinciple {
    title: string;
    description: string;
}

export interface ParsedCertificationAchievement {
    type: "certification" | "achievement" | null;
    title: string | null;
    issuer: string | null;
    issuedOn: string | null;
    description: string | null;
    referenceUrl: string | null;
    imageUrl: string | null;
}
