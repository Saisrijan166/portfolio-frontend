import { notify } from "@/store/useGlobalNotifyStore";
import type { ContactLinkDto } from "@/lib/portfolio.types";

export type ValidationIssue = {
    field: string;
    message: string;
};

export const ADMIN_LIMITS = {
    shared: {
        shortText: 60,
        longText: 1000,
        url: 255,
        email: 80,
        listItem: 100,
    },
    about: {
        aboutText: 2500,
        maxParagraphs: 10,
        maxPrinciples: 6,
        principleTitle: 30,
        principleDescription: 125,
        shortTags: 20,
        shortBio: 300,
    },
    projects: {
        maxTechStack: 12,
        maxScreenshots: 6,
        projectTags: 15,
    },
    experience: {
        maxResponsibilities: 10,
        maxAchievements: 10,
        maxSkills: 25,
        minYear: 1950,
        maxYear: 2100,
    },
    certificationAchievements: {
        maxItems: 10,
        text: 30,
        description: 150,
    },
    profile: {
        maxProfessionalLinks: 5,
        maxSocialLinks: 5,
    },
    contact: {
        maxProfessionalLinks: 5,
        maxSocialLinks: 5,
    },
    skills: {
        metaDescription: 100,
        shortTags: 30,
    },
    resume: {
        lastUpdated: 150,
    },
} as const;

const HTTP_URL_PATTERN = /^https?:\/\/.+$/i;
const HTTP_URL_OR_ABSOLUTE_PATH_PATTERN = /^(https?:\/\/.+|\/.+)$/i;
const HTTP_URL_OR_MAILTO_PATTERN = /^(https?:\/\/.+|mailto:.+)$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function trimValue(value: string | null | undefined): string {
    return typeof value === "string" ? value.trim() : "";
}

export function nullIfBlank(value: string | null | undefined): string | null {
    const trimmed = trimValue(value);
    return trimmed ? trimmed : null;
}

export function sanitizeStringArray(values: Array<string | null | undefined> | null | undefined): string[] {
    return (values || []).map(trimValue).filter(Boolean);
}

export function sanitizeLinks(links: ContactLinkDto[] | null | undefined): ContactLinkDto[] {
    return (links || [])
        .map((link) => ({
            label: trimValue(link.label),
            url: trimValue(link.url),
        }))
        .filter((link) => link.label || link.url);
}

export function validateRequired(
    issues: ValidationIssue[],
    field: string,
    value: string | null | undefined,
    label: string
) {
    if (!trimValue(value)) {
        issues.push({ field, message: `${label} is required.` });
    }
}

export function validateMaxLength(
    issues: ValidationIssue[],
    field: string,
    value: string | null | undefined,
    max: number,
    label: string
) {
    if (trimValue(value).length > max) {
        issues.push({ field, message: `${label} exceeds ${max} characters.` });
    }
}

export function validateEmail(
    issues: ValidationIssue[],
    field: string,
    value: string | null | undefined,
    label: string,
    required = false
) {
    const trimmed = trimValue(value);
    if (!trimmed) {
        if (required) {
            issues.push({ field, message: `${label} is required.` });
        }
        return;
    }

    if (trimmed.length > ADMIN_LIMITS.shared.email) {
        issues.push({ field, message: `${label} exceeds ${ADMIN_LIMITS.shared.email} characters.` });
        return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
        issues.push({ field, message: `${label} must be valid.` });
    }
}

export function validateHttpUrl(
    issues: ValidationIssue[],
    field: string,
    value: string | null | undefined,
    label: string,
    required = false
) {
    validatePattern(issues, field, value, label, HTTP_URL_PATTERN, required);
}

export function validateHttpUrlOrAbsolutePath(
    issues: ValidationIssue[],
    field: string,
    value: string | null | undefined,
    label: string,
    required = false
) {
    validatePattern(issues, field, value, label, HTTP_URL_OR_ABSOLUTE_PATH_PATTERN, required);
}

export function validateHttpUrlOrMailto(
    issues: ValidationIssue[],
    field: string,
    value: string | null | undefined,
    label: string,
    required = false
) {
    validatePattern(issues, field, value, label, HTTP_URL_OR_MAILTO_PATTERN, required);
}

export function validateListCount(
    issues: ValidationIssue[],
    field: string,
    values: unknown[] | null | undefined,
    max: number,
    label: string
) {
    if ((values || []).length > max) {
        issues.push({ field, message: `${label} cannot contain more than ${max} items.` });
    }
}

export function validateYearRange(
    issues: ValidationIssue[],
    startYear: number | null | undefined,
    endYear: number | null | undefined,
    current: boolean
) {
    if (typeof startYear === "number") {
        if (startYear < ADMIN_LIMITS.experience.minYear || startYear > ADMIN_LIMITS.experience.maxYear) {
            issues.push({ field: "startYear", message: "Start year is not valid." });
        }
    }

    if (typeof endYear === "number") {
        if (endYear < ADMIN_LIMITS.experience.minYear || endYear > ADMIN_LIMITS.experience.maxYear) {
            issues.push({ field: "endYear", message: "End year is not valid." });
        }
    }

    if (
        typeof startYear === "number" &&
        typeof endYear === "number" &&
        !current &&
        startYear > endYear
    ) {
        issues.push({ field: "startYear", message: "Start year must be before or equal to end year." });
    }
}

export function validateLinkRows(
    issues: ValidationIssue[],
    links: ContactLinkDto[],
    fieldPrefix: string,
    groupLabel: string,
    max: number
) {
    validateListCount(issues, fieldPrefix, links, max, groupLabel);

    links.forEach((link, index) => {
        const label = trimValue(link.label);
        const url = trimValue(link.url);
        const labelField = `${fieldPrefix}.${index}.label`;
        const urlField = `${fieldPrefix}.${index}.url`;
        const rowLabel = `${groupLabel} link ${index + 1}`;

        if (!label && !url) {
            return;
        }

        if (!label) {
            issues.push({ field: labelField, message: `${rowLabel} label is required.` });
        }
        if (!url) {
            issues.push({ field: urlField, message: `${rowLabel} URL is required.` });
        }

        validateMaxLength(issues, labelField, label, ADMIN_LIMITS.shared.shortText, `${rowLabel} label`);
        validateMaxLength(issues, urlField, url, ADMIN_LIMITS.shared.url, `${rowLabel} URL`);

        if (url && !HTTP_URL_OR_MAILTO_PATTERN.test(url)) {
            issues.push({ field: urlField, message: `${rowLabel} URL must be a valid URL or mailto link.` });
        }
    });
}

export function collectErrorFields(issues: ValidationIssue[]): Set<string> {
    return new Set(issues.map((issue) => issue.field));
}

export function notifyValidationIssue(issues: ValidationIssue[]) {
    if (issues.length > 0) {
        notify.warning(issues[0].message);
    }
}

export function getCharacterCountLabel(value: string | null | undefined, max: number): string {
    return `${(value || "").length} / ${max} characters`;
}

function validatePattern(
    issues: ValidationIssue[],
    field: string,
    value: string | null | undefined,
    label: string,
    pattern: RegExp,
    required: boolean
) {
    const trimmed = trimValue(value);
    if (!trimmed) {
        if (required) {
            issues.push({ field, message: `${label} is required.` });
        }
        return;
    }

    if (trimmed.length > ADMIN_LIMITS.shared.url) {
        issues.push({ field, message: `${label} exceeds ${ADMIN_LIMITS.shared.url} characters.` });
        return;
    }

    if (!pattern.test(trimmed)) {
        issues.push({ field, message: `${label} format is invalid.` });
    }
}
