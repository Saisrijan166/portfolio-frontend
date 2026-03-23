"use client";

export type ResumeSourceKind = "remote" | "path" | "blob";

export type ParsedResumeSource = {
  raw: string;
  normalized: string;
  kind: ResumeSourceKind;
  filename: string;
  pathname: string;
  probablyPdf: boolean;
};

export type ResumeValidationResult = {
  valid: boolean;
  normalized: string;
  message: string | null;
  parsed: ParsedResumeSource | null;
};

type ResumeValidationOptions = {
  allowBlob?: boolean;
};

const REMOTE_HOSTNAME_PATTERN =
  /^(localhost|\d{1,3}(?:\.\d{1,3}){3}|(?:[a-z0-9-]+\.)+[a-z]{2,})$/i;
const GOOGLE_DRIVE_FILE_PATTERN = /^\/file\/d\/([^/]+)\//i;
const GOOGLE_DRIVE_OPEN_PATTERN = /^\/open$/i;
const GITHUB_BLOB_PATTERN = /^\/([^/]+)\/([^/]+)\/blob\/(.+)$/i;

function extractFilename(pathname: string): string {
  const segment = pathname.split("/").filter(Boolean).pop();
  return segment || "resume.pdf";
}

function normalizeRemoteDocumentUrl(url: URL): string {
  if (url.hostname === "github.com") {
    const match = url.pathname.match(GITHUB_BLOB_PATTERN);
    if (match) {
      const [, owner, repo, rest] = match;
      return `https://raw.githubusercontent.com/${owner}/${repo}/${rest}`;
    }
  }

  if (url.hostname === "drive.google.com") {
    const fileMatch = url.pathname.match(GOOGLE_DRIVE_FILE_PATTERN);
    if (fileMatch) {
      return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
    }

    if (GOOGLE_DRIVE_OPEN_PATTERN.test(url.pathname)) {
      const fileId = url.searchParams.get("id");
      if (fileId) {
        return `https://drive.google.com/file/d/${fileId}/preview`;
      }
    }
  }

  return url.toString();
}

export function parseResumeSource(value: string | null | undefined): ParsedResumeSource | null {
  const normalized = typeof value === "string" ? value.trim() : "";
  if (!normalized) {
    return null;
  }

  if (normalized.startsWith("blob:")) {
    return {
      raw: value ?? "",
      normalized,
      kind: "blob",
      filename: "document.pdf",
      pathname: normalized,
      probablyPdf: true,
    };
  }

  if (normalized.startsWith("/")) {
    const [pathname] = normalized.split(/[?#]/, 1);
    return {
      raw: value ?? "",
      normalized,
      kind: "path",
      filename: extractFilename(pathname),
      pathname,
      probablyPdf: pathname.toLowerCase().endsWith(".pdf"),
    };
  }

  try {
    const url = new URL(normalized);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    const normalizedRemoteUrl = normalizeRemoteDocumentUrl(url);
    const normalizedRemote = new URL(normalizedRemoteUrl);

    return {
      raw: value ?? "",
      normalized: normalizedRemote.toString(),
      kind: "remote",
      filename: extractFilename(normalizedRemote.pathname),
      pathname: normalizedRemote.pathname,
      probablyPdf:
        normalizedRemote.pathname.toLowerCase().endsWith(".pdf") ||
        normalizedRemote.hostname === "drive.google.com",
    };
  } catch {
    return null;
  }
}

export function validateResumeSource(
  value: string | null | undefined,
  options?: ResumeValidationOptions
): ResumeValidationResult {
  const normalized = typeof value === "string" ? value.trim() : "";
  const allowBlob = options?.allowBlob ?? true;

  if (!normalized) {
    return {
      valid: false,
      normalized: "",
      message: "Resume URL is required.",
      parsed: null,
    };
  }

  if (normalized.startsWith("blob:")) {
    if (!allowBlob) {
      return {
        valid: false,
        normalized,
        message: "Local preview URLs cannot be saved. Use a permanent http(s) URL or absolute path.",
        parsed: null,
      };
    }

    return {
      valid: true,
      normalized,
      message: null,
      parsed: parseResumeSource(normalized),
    };
  }

  if (/\s/.test(normalized)) {
    return {
      valid: false,
      normalized,
      message: "Resume URL cannot contain spaces.",
      parsed: null,
    };
  }

  if (normalized.startsWith("/")) {
    if (normalized === "/") {
      return {
        valid: false,
        normalized,
        message: "Resume URL must point to a valid absolute path.",
        parsed: null,
      };
    }

    return {
      valid: true,
      normalized,
      message: null,
      parsed: parseResumeSource(normalized),
    };
  }

  let url: URL;
  try {
    url = new URL(normalized);
  } catch {
    return {
      valid: false,
      normalized,
      message: "Resume URL must be a valid http(s) URL or absolute path.",
      parsed: null,
    };
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return {
      valid: false,
      normalized,
      message: "Resume URL must use http or https.",
      parsed: null,
    };
  }

  if (!REMOTE_HOSTNAME_PATTERN.test(url.hostname)) {
    return {
      valid: false,
      normalized,
      message: "Resume URL must use a valid host name.",
      parsed: null,
    };
  }

  return {
    valid: true,
    normalized: normalizeRemoteDocumentUrl(url),
    message: null,
    parsed: parseResumeSource(normalizeRemoteDocumentUrl(url)),
  };
}

export function getResumePreviewDisplayTitle(value: string | null | undefined): string {
  const parsed = parseResumeSource(value);
  return parsed?.filename || "Resume Preview";
}
