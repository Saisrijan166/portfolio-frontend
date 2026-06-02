import type {
  AboutDto, ProfileDto, ProjectDto, ExperienceDto,
  SkillDto, CertificationAchievementDto, ContactDto, ResumeDto,
} from "@/lib/portfolio.types";
import type { PortfolioData } from "./types";

export function adaptToPortfolioData(
  about: AboutDto | null,
  projects: ProjectDto[] | null,
  experience: ExperienceDto[] | null,
  skills: SkillDto[] | null,
  certifications: CertificationAchievementDto[] | null,
  contact: ContactDto | null,
  resume: ResumeDto | null,
  profile: ProfileDto | null = null,
): PortfolioData {
  return {
    identity: {
      name: about?.name ?? null,
      roleTitle: about?.roleTitle ?? null,
      image: about?.image ?? null,
      location: about?.location ?? null,
      availability: about?.availability ?? null,
    },
    about,
    experience: (experience ?? []).filter((e) => !e.academic),
    education: (experience ?? []).filter((e) => e.academic),
    projects: projects ?? [],
    skills: skills ?? [],
    certifications: certifications ?? [],
    contact: contact ?? null,
    resume: resume ?? null,
    profile: profile ?? null,
  };
}
