"use client";

import type { ResumeParseResponse } from "@/lib/portfolio.types";

export type ResumeAiSectionId =
  | "profile"
  | "contact"
  | "about"
  | "experience"
  | "education"
  | "projects"
  | "certifications"
  | "skills";

export type ResumeAiSectionMode = "merge" | "replace";

export interface ResumeAiSectionDefinition {
  id: ResumeAiSectionId;
  label: string;
  mode: ResumeAiSectionMode;
  summary: string;
  isExtracted: (data: ResumeParseResponse) => boolean;
}

function hasText(value: string | null | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function hasArrayItems<T>(
  items: T[] | null | undefined,
  predicate?: (item: T) => boolean
): boolean {
  if (!Array.isArray(items) || items.length === 0) {
    return false;
  }

  if (!predicate) {
    return items.length > 0;
  }

  return items.some(predicate);
}

const resumeAiSectionRegistry: ResumeAiSectionDefinition[] = [
  {
    id: "profile",
    label: "Profile",
    mode: "merge",
    summary: "Only extracted identity fields will be updated.",
    isExtracted: (data) =>
      [data.name, data.headline, data.location, data.availability].some(hasText),
  },
  {
    id: "contact",
    label: "Contact",
    mode: "merge",
    summary: "Only extracted email and links will be updated.",
    isExtracted: (data) =>
      [
        data.email,
        data.linkedinUrl,
        data.githubUrl,
        data.websiteUrl,
      ].some(hasText) ||
      hasArrayItems(data.otherLinks, (item) => hasText(item?.label) || hasText(item?.url)),
  },
  {
    id: "about",
    label: "About",
    mode: "merge",
    summary: "Only extracted fields will be updated.",
    isExtracted: (data) =>
      [data.name, data.headline, data.summary, data.experienceYears].some(hasText) ||
      hasArrayItems(data.about, hasText) ||
      hasArrayItems(
        data.principles,
        (item) => hasText(item?.title) || hasText(item?.description)
      ),
  },
  {
    id: "experience",
    label: "Experience",
    mode: "replace",
    summary: "Existing professional experience entries will be replaced.",
    isExtracted: (data) =>
      hasArrayItems(
        data.experience,
        (item) => hasText(item?.company) || hasText(item?.roleTitle)
      ),
  },
  {
    id: "education",
    label: "Education",
    mode: "replace",
    summary: "Existing academic entries will be replaced.",
    isExtracted: (data) =>
      hasArrayItems(
        data.education,
        (item) => hasText(item?.degree) || hasText(item?.institute)
      ),
  },
  {
    id: "projects",
    label: "Projects",
    mode: "replace",
    summary: "Existing project entries will be replaced.",
    isExtracted: (data) => hasArrayItems(data.projects, (item) => hasText(item?.name)),
  },
  {
    id: "certifications",
    label: "Certifications & Achievements",
    mode: "replace",
    summary: "Existing certification and achievement entries will be replaced.",
    isExtracted: (data) =>
      hasArrayItems(data.certificationAchievements, (item) => hasText(item?.title)),
  },
  {
    id: "skills",
    label: "Skills",
    mode: "replace",
    summary: "Existing skill entries will be replaced.",
    isExtracted: (data) => hasArrayItems(data.skills, (item) => hasText(item?.name)),
  },
];

export function getResumeAiSectionDefinition(
  id: ResumeAiSectionId
): ResumeAiSectionDefinition {
  const definition = resumeAiSectionRegistry.find((item) => item.id === id);
  if (!definition) {
    throw new Error(`Unknown resume AI section: ${id}`);
  }
  return definition;
}

export function getExtractedResumeAiSections(
  data: ResumeParseResponse
): ResumeAiSectionDefinition[] {
  return resumeAiSectionRegistry.filter((section) => section.isExtracted(data));
}
