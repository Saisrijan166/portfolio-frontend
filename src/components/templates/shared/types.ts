import type {
  AboutDto, ProfileDto, ProjectDto, ExperienceDto,
  SkillDto, CertificationAchievementDto, ContactDto, ResumeDto,
} from "@/lib/portfolio.types";

export interface PortfolioData {
  identity: {
    name: string | null;
    roleTitle: string | null;
    image: string | null;
    location: string | null;
    availability: string | null;
  };
  about: AboutDto | null;
  experience: ExperienceDto[];       // filtered: academic === false
  education: ExperienceDto[];        // filtered: academic === true
  projects: ProjectDto[];
  skills: SkillDto[];
  certifications: CertificationAchievementDto[];
  contact: ContactDto | null;
  resume: ResumeDto | null;
  profile: ProfileDto | null;
}
