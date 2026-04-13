import type { AboutDto, SkillDto, ExperienceDto, CertificationAchievementDto } from "@/lib/portfolio.types";
import type { ProjectItem } from "@/data/portfolioContent/projectsContent";

function cleanText(value: string | null | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

function joinParts(parts: Array<string | null | undefined>): string {
  return parts.map(cleanText).filter(Boolean).join(" ");
}

export function buildAboutSummaryContent(about: AboutDto | null): string {
  if (!about) {
    return "";
  }

  const lines: string[] = [];

  const intro = joinParts([about.name, about.roleTitle, about.bio]);
  if (intro) {
    lines.push(intro);
  }

  const facts = [
    about.location ? `Location: ${cleanText(about.location)}` : "",
    about.availability ? `Availability: ${cleanText(about.availability)}` : "",
    about.experienceYears ? `Experience: ${cleanText(about.experienceYears)}` : "",
  ].filter(Boolean);

  if (facts.length > 0) {
    lines.push(facts.join(" | "));
  }

  for (const paragraph of about.about ?? []) {
    const cleaned = cleanText(paragraph);
    if (cleaned) {
      lines.push(cleaned);
    }
  }

  for (const principle of about.principles ?? []) {
    const cleaned = joinParts([principle.title, principle.description]);
    if (cleaned) {
      lines.push(`Principle: ${cleaned}`);
    }
  }

  return lines.join("\n");
}

export function buildProjectsSummaryContent(projects: ProjectItem[]): string {
  return projects
    .map((project, index) =>
      joinParts([
        `Project ${index + 1}: ${project.name}`,
        project.type ? `Type ${project.type}.` : "",
        project.status ? `Status ${project.status}.` : "",
        project.year ? `Year ${project.year}.` : "",
        project.overview,
        project.techStack?.length
          ? `Tech stack: ${project.techStack.map(cleanText).filter(Boolean).join(", ")}.`
          : "",
        project.research ? "Research project." : "",
      ])
    )
    .filter(Boolean)
    .join("\n");
}

export function buildSkillsSummaryContent(skills: SkillDto[]): string {
  if (skills.length === 0) {
    return "";
  }

  const domainMap = new Map<string, string[]>();
  const metaLines: string[] = [];

  for (const skill of skills) {
    if (skill.metaSkill) {
      const metaText = joinParts([skill.name, skill.metaDescription]);
      if (metaText) {
        metaLines.push(metaText);
      }
      continue;
    }

    const domain = cleanText(skill.domain) || "Other";
    const domainSkills = domainMap.get(domain) ?? [];
    domainSkills.push(
      joinParts([
        skill.name,
        skill.level > 0 ? `(level ${skill.level})` : "",
      ])
    );
    domainMap.set(domain, domainSkills);
  }

  const domainLines = Array.from(domainMap.entries()).map(
    ([domain, domainSkills]) => `${domain}: ${domainSkills.join(", ")}`
  );

  return [...domainLines, ...metaLines.map((line) => `Meta: ${line}`)]
    .filter(Boolean)
    .join("\n");
}

export function buildExperienceSummaryContent(experiences: ExperienceDto[]): string {
  return experiences
    .map(exp => joinParts([
      `Role: ${exp.roleTitle} at ${exp.company}`,
      exp.duration ? `Duration: ${exp.duration}` : "",
      exp.responsibilities?.length ? `Responsibilities: ${exp.responsibilities.map(cleanText).filter(Boolean).join(" ")}` : "",
      exp.achievements?.length ? `Achievements: ${exp.achievements.map(cleanText).filter(Boolean).join(" ")}` : "",
    ]))
    .filter(Boolean)
    .join("\n");
}

export function buildCertificationsSummaryContent(certs: CertificationAchievementDto[]): string {
  return certs
    .map(cert => joinParts([
      `${cert.type === "certification" ? "Certification" : "Achievement"}: ${cert.title}`,
      cert.issuer ? `Issuer: ${cert.issuer}` : "",
      cert.description ? `Description: ${cert.description}` : "",
    ]))
    .filter(Boolean)
    .join("\n");
}
