"use client";

import {
  adminAboutApi,
  adminPortfolioApi,
  adminProfileApi,
  adminResumeAiApi,
  getApiErrorMessage,
} from "@/lib/api";
import type {
  AboutDto,
  CertificationAchievementDto,
  ContactDto,
  ContactLinkDto,
  EducationDto,
  ExperienceDto,
  ParsedCertificationAchievement,
  ParsedEducation,
  ParsedExperience,
  ParsedProject,
  ProfileDto,
  ProjectDto,
  ResumeAiBulkInsertPayload,
  ResumeAiBulkMutationResponse,
  ResumeAiBulkSectionId,
  ResumeParseResponse,
  SkillDto,
} from "@/lib/portfolio.types";
import {
  getResumeAiSectionDefinition,
  type ResumeAiSectionId,
} from "@/lib/resumeAiSections";

interface ResumeAiSaveFailure {
  id: ResumeAiSectionId;
  label: string;
  message: string;
}

export interface ResumeAiSaveResult {
  savedSectionIds: ResumeAiSectionId[];
  failedSections: ResumeAiSaveFailure[];
  savedProfile: ProfileDto | null;
  savedAbout: AboutDto | null;
  savedContact: ContactDto | null;
}

const BULK_SECTION_IDS: ResumeAiBulkSectionId[] = [
  "experience",
  "education",
  "projects",
  "certifications",
  "skills",
];

function hasText(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function uniqueLinks(links: ContactLinkDto[]): ContactLinkDto[] {
  const seen = new Set<string>();

  return links.filter((link) => {
    const label = link.label?.trim() ?? "";
    const url = link.url?.trim() ?? "";
    if (!label && !url) {
      return false;
    }

    const key = `${label.toLowerCase()}::${url.toLowerCase()}`;
    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

function mergeText(
  incoming: string | null | undefined,
  current: string | null | undefined
): string | null {
  return hasText(incoming) ? incoming.trim() : current ?? null;
}

function mergeList<T>(
  incoming: T[] | null | undefined,
  current: T[] | null | undefined,
  hasValue: (item: T) => boolean
): T[] | null {
  if (Array.isArray(incoming) && incoming.some(hasValue)) {
    return incoming.filter(hasValue);
  }
  return current ?? null;
}

function getExtractedContactLinks(data: ResumeParseResponse): {
  professionalLinks: ContactLinkDto[] | null;
  socialLinks: ContactLinkDto[] | null;
} {
  const professionalLinks = uniqueLinks(
    [
      hasText(data.linkedinUrl)
        ? { label: "LinkedIn", url: data.linkedinUrl.trim() }
        : null,
      hasText(data.githubUrl)
        ? { label: "GitHub", url: data.githubUrl.trim() }
        : null,
      hasText(data.websiteUrl)
        ? { label: "Website", url: data.websiteUrl.trim() }
        : null,
    ].filter((item): item is ContactLinkDto => item !== null)
  );

  const socialLinks = uniqueLinks(
    (data.otherLinks ?? [])
      .map((link) => ({
        label: link.label?.trim() ?? "",
        url: link.url?.trim() ?? "",
      }))
      .filter((link) => hasText(link.label) || hasText(link.url))
  );

  return {
    professionalLinks: professionalLinks.length > 0 ? professionalLinks : null,
    socialLinks: socialLinks.length > 0 ? socialLinks : null,
  };
}

function buildMergedProfilePayload(
  existing: ProfileDto | null,
  data: ResumeParseResponse
): ProfileDto {
  return {
    name: mergeText(data.name, existing?.name),
    roleTitle: existing?.roleTitle ?? null,
    location: mergeText(data.location, existing?.location),
    availability: mergeText(data.availability, existing?.availability),
    primaryEmail: existing?.primaryEmail ?? null,
    professionalLinks: existing?.professionalLinks ?? null,
    socialLinks: existing?.socialLinks ?? null,
    osName: existing?.osName ?? null,
    accountType: existing?.accountType ?? null,
    access: existing?.access ?? null,
    roleDescription: existing?.roleDescription ?? null,
  };
}

function buildMergedAboutPayload(
  existing: AboutDto | null,
  data: ResumeParseResponse,
  options?: {
    identityOnly?: boolean;
  }
): AboutDto {
  const identityOnly = options?.identityOnly ?? false;

  return {
    name: mergeText(data.name, existing?.name),
    roleTitle: mergeText(data.headline, existing?.roleTitle),
    bio: identityOnly ? existing?.bio ?? null : mergeText(data.summary, existing?.bio),
    image: existing?.image ?? null,
    location: identityOnly ? existing?.location ?? null : mergeText(data.location, existing?.location),
    availability: identityOnly ? existing?.availability ?? null : mergeText(data.availability, existing?.availability),
    experienceYears: identityOnly ? existing?.experienceYears ?? null : mergeText(data.experienceYears, existing?.experienceYears),
    about: identityOnly ? existing?.about ?? null : mergeList(data.about, existing?.about, hasText),
    principles: identityOnly
      ? existing?.principles ?? null
      : mergeList(
          data.principles?.map((item) => ({
            title: item.title?.trim() ?? "",
            description: item.description?.trim() ?? "",
          })),
          existing?.principles,
          (item) => hasText(item.title) && hasText(item.description)
        ),
  };
}

function buildMergedContactPayload(
  existing: ContactDto | null,
  data: ResumeParseResponse
): ContactDto {
  const extractedLinks = getExtractedContactLinks(data);

  return {
    primaryEmail: mergeText(data.email, existing?.primaryEmail) ?? "",
    professionalLinks:
      extractedLinks.professionalLinks ?? existing?.professionalLinks ?? [],
    socialLinks: extractedLinks.socialLinks ?? existing?.socialLinks ?? [],
  };
}

function buildExperiencePayload(item: ParsedExperience): ExperienceDto {
  return {
    company: item.company?.trim() ?? "",
    roleTitle: item.roleTitle?.trim() ?? "",
    duration: item.duration?.trim() ?? "",
    startMonth: item.startMonth,
    startYear: item.startYear,
    endMonth: item.endMonth,
    endYear: item.endYear,
    current: item.current ?? false,
    responsibilities: (item.responsibilities ?? []).filter(hasText),
    achievements: (item.achievements ?? []).filter(hasText),
    skills: (item.skills ?? []).filter(hasText),
    academic: false,
    level: null,
    institute: null,
    location: item.location?.trim() ?? null,
    degree: null,
    scoreLabel: null,
    scoreValue: null,
  };
}

function buildEducationPayload(item: ParsedEducation): EducationDto {
  return {
    level: item.level?.trim() ?? "",
    institute: item.institute?.trim() ?? "",
    location: item.location?.trim() ?? "",
    degree: item.degree?.trim() ?? "",
    scoreLabel: item.scoreLabel?.trim() ?? "",
    scoreValue: item.scoreValue?.trim() ?? "",
    duration: item.duration?.trim() ?? "",
  };
}

function buildProjectPayload(item: ParsedProject): ProjectDto {
  return {
    name: item.name?.trim() ?? "",
    type: item.type?.trim() || "Personal",
    status: item.status?.trim() || "Completed",
    year: item.year?.trim() ?? "",
    overview: item.overview?.trim() ?? "",
    techStack: (item.techStack ?? []).filter(hasText),
    liveLink: hasText(item.liveLink) ? item.liveLink.trim() : undefined,
    sourceLink: hasText(item.sourceLink) ? item.sourceLink.trim() : undefined,
    research: false,
  };
}

function buildCertificationPayload(
  item: ParsedCertificationAchievement
): CertificationAchievementDto {
  return {
    type: item.type === "achievement" ? "achievement" : "certification",
    title: item.title?.trim() ?? "",
    issuer: hasText(item.issuer) ? item.issuer.trim() : null,
    issuedOn: hasText(item.issuedOn) ? item.issuedOn.trim() : null,
    description: hasText(item.description) ? item.description.trim() : null,
    referenceUrl: hasText(item.referenceUrl) ? item.referenceUrl.trim() : null,
    imageUrl: hasText(item.imageUrl) ? item.imageUrl.trim() : null,
  };
}

function buildSkillPayloads(data: ResumeParseResponse): SkillDto[] {
  const seen = new Set<string>();

  return (data.skills ?? [])
    .map((skill) => skill.trim())
    .filter((skill) => skill.length > 0)
    .filter((skill) => {
      const key = skill.toLowerCase();
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    })
    .map((skill) => ({
      domain: "General",
      name: skill,
      level: 0,
      isMetaSkill: false,
    }));
}

async function runSectionSave(
  id: ResumeAiSectionId,
  action: () => Promise<void>,
  result: ResumeAiSaveResult
) {
  const definition = getResumeAiSectionDefinition(id);

  try {
    await action();
    result.savedSectionIds.push(id);
  } catch (error) {
    result.failedSections.push({
      id,
      label: definition.label,
      message:
        error instanceof Error && hasText(error.message)
          ? error.message
          : "Failed to update section.",
    });
  }
}

function buildBulkInsertPayload(
  data: ResumeParseResponse,
  sectionIds: ResumeAiBulkSectionId[]
): ResumeAiBulkInsertPayload {
  const selected = new Set(sectionIds);

  return {
    sections: sectionIds,
    experience: selected.has("experience")
      ? (data.experience ?? [])
          .filter((item) => hasText(item.company) || hasText(item.roleTitle))
          .map(buildExperiencePayload)
      : [],
    education: selected.has("education")
      ? (data.education ?? [])
          .filter((item) => hasText(item.degree) || hasText(item.institute))
          .map(buildEducationPayload)
      : [],
    projects: selected.has("projects")
      ? (data.projects ?? [])
          .filter((item) => hasText(item.name))
          .map(buildProjectPayload)
      : [],
    certifications: selected.has("certifications")
      ? (data.certificationAchievements ?? [])
          .filter((item) => hasText(item.title))
          .map(buildCertificationPayload)
      : [],
    skills: selected.has("skills") ? buildSkillPayloads(data) : [],
  };
}

function getBulkResultMap(response: ResumeAiBulkMutationResponse) {
  return new Map(response.results.map((item) => [item.section, item]));
}

export async function saveResumeAiSections(
  data: ResumeParseResponse,
  sectionIds: ResumeAiSectionId[]
): Promise<ResumeAiSaveResult> {
  const selected = new Set(sectionIds);
  const result: ResumeAiSaveResult = {
    savedSectionIds: [],
    failedSections: [],
    savedProfile: null,
    savedAbout: null,
    savedContact: null,
  };

  if (selected.has("profile")) {
    await runSectionSave(
      "profile",
      async () => {
        const existing = await adminProfileApi.getProfile();
        result.savedProfile = await adminProfileApi.updateProfile(
          buildMergedProfilePayload(existing, data)
        );

        if (!selected.has("about") && (hasText(data.name) || hasText(data.headline))) {
          const existingAbout = await adminAboutApi.getAbout();
          result.savedAbout = await adminAboutApi.updateAbout(
            buildMergedAboutPayload(existingAbout, data, { identityOnly: true })
          );
        }
      },
      result
    );
  }

  if (selected.has("contact")) {
    await runSectionSave(
      "contact",
      async () => {
        const existing = await adminPortfolioApi.getContact();
        result.savedContact = await adminPortfolioApi.updateContact(
          buildMergedContactPayload(existing, data)
        );
      },
      result
    );
  }

  if (selected.has("about")) {
    await runSectionSave(
      "about",
      async () => {
        const existing = await adminAboutApi.getAbout();
        result.savedAbout = await adminAboutApi.updateAbout(
          buildMergedAboutPayload(existing, data)
        );
      },
      result
    );
  }

  const bulkSections = BULK_SECTION_IDS.filter((id) => selected.has(id));
  if (bulkSections.length > 0) {
    let sectionsReadyForInsert: ResumeAiBulkSectionId[] = [];

    try {
      const deleteResponse = await adminResumeAiApi.bulkDeleteSections({
        sections: bulkSections,
      });
      const deleteResults = getBulkResultMap(deleteResponse);

      for (const id of bulkSections) {
        const sectionResult = deleteResults.get(id);
        if (sectionResult?.success) {
          sectionsReadyForInsert.push(id);
          continue;
        }

        result.failedSections.push({
          id,
          label: getResumeAiSectionDefinition(id).label,
          message: sectionResult?.message || "Failed to delete existing section data.",
        });
      }
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Failed to delete existing section data."
      );

      for (const id of bulkSections) {
        result.failedSections.push({
          id,
          label: getResumeAiSectionDefinition(id).label,
          message,
        });
      }
      sectionsReadyForInsert = [];
    }

    if (sectionsReadyForInsert.length > 0) {
      try {
        const insertResponse = await adminResumeAiApi.bulkInsertSections(
          buildBulkInsertPayload(data, sectionsReadyForInsert)
        );
        const insertResults = getBulkResultMap(insertResponse);

        for (const id of sectionsReadyForInsert) {
          const sectionResult = insertResults.get(id);
          if (sectionResult?.success) {
            result.savedSectionIds.push(id);
            continue;
          }

          result.failedSections.push({
            id,
            label: getResumeAiSectionDefinition(id).label,
            message: sectionResult?.message || "Failed to save section data.",
          });
        }
      } catch (error) {
        const message = getApiErrorMessage(error, "Failed to save section data.");
        for (const id of sectionsReadyForInsert) {
          result.failedSections.push({
            id,
            label: getResumeAiSectionDefinition(id).label,
            message,
          });
        }
      }
    }
  }

  return result;
}
