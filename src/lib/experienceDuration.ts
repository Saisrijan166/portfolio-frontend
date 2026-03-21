export const MONTH_OPTIONS = [
  { value: 1, label: "Jan" },
  { value: 2, label: "Feb" },
  { value: 3, label: "Mar" },
  { value: 4, label: "Apr" },
  { value: 5, label: "May" },
  { value: 6, label: "Jun" },
  { value: 7, label: "Jul" },
  { value: 8, label: "Aug" },
  { value: 9, label: "Sep" },
  { value: 10, label: "Oct" },
  { value: 11, label: "Nov" },
  { value: 12, label: "Dec" },
] as const;

export type ParsedExperienceDuration = {
  startMonth: number | null;
  startYear: number | null;
  endMonth: number | null;
  endYear: number | null;
  current: boolean;
};

const MONTH_LOOKUP = new Map(MONTH_OPTIONS.map((month) => [month.label.toLowerCase(), month.value]));

export function formatExperienceDuration(input: ParsedExperienceDuration): string {
  if (!input.startMonth || !input.startYear) {
    return "";
  }
  const start = formatMonthYear(input.startMonth, input.startYear);
  const end = input.current
    ? "Present"
    : input.endMonth && input.endYear
      ? formatMonthYear(input.endMonth, input.endYear)
      : "";
  return end ? `${start} - ${end}` : start;
}

export function parseExperienceDuration(value: string | null | undefined): ParsedExperienceDuration {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    return emptyParsedDuration();
  }

  const parts = trimmed.split(/\s*[-–—]\s*/);
  if (parts.length !== 2) {
    return emptyParsedDuration();
  }

  const start = parsePart(parts[0]);
  if (!start) {
    return emptyParsedDuration();
  }

  const endToken = parts[1]?.trim();
  if (/^present$/i.test(endToken)) {
    return {
      startMonth: start.month,
      startYear: start.year,
      endMonth: null,
      endYear: null,
      current: true,
    };
  }

  const end = parsePart(endToken);
  if (!end) {
    return emptyParsedDuration();
  }

  return {
    startMonth: start.month,
    startYear: start.year,
    endMonth: end.month,
    endYear: end.year,
    current: false,
  };
}

export function compareExperiencePeriods(
  startYear: number,
  startMonth: number,
  endYear: number,
  endMonth: number
): number {
  return startYear * 100 + startMonth - (endYear * 100 + endMonth);
}

export function emptyParsedDuration(): ParsedExperienceDuration {
  return {
    startMonth: null,
    startYear: null,
    endMonth: null,
    endYear: null,
    current: false,
  };
}

function parsePart(value: string): { month: number; year: number } | null {
  const trimmed = value.trim();
  const tokens = trimmed.split(/\s+/);
  if (tokens.length !== 2) {
    return null;
  }

  const month = MONTH_LOOKUP.get(tokens[0].slice(0, 3).toLowerCase());
  const year = Number(tokens[1]);
  if (!month || !Number.isInteger(year)) {
    return null;
  }

  return { month, year };
}

function formatMonthYear(month: number, year: number): string {
  const label = MONTH_OPTIONS.find((option) => option.value === month)?.label ?? "Jan";
  return `${label} ${year}`;
}

export function calculateTotalDuration(
  startMonth: number | null | undefined,
  startYear: number | null | undefined,
  endMonth: number | null | undefined,
  endYear: number | null | undefined,
  current: boolean
): string {
  if (!startMonth || !startYear) return "";

  const now = new Date();
  const effectiveEndYear = current ? now.getFullYear() : endYear;
  const effectiveEndMonth = current ? now.getMonth() + 1 : endMonth;

  if (!effectiveEndYear || !effectiveEndMonth) return "";

  const totalMonths = (effectiveEndYear - startYear) * 12 + (effectiveEndMonth - startMonth) + 1;

  if (totalMonths <= 0) return "Less than a month";

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yearParts = years > 0 ? `${years} ${years === 1 ? "year" : "years"}` : "";
  const monthParts = months > 0 ? `${months} ${months === 1 ? "month" : "months"}` : "";

  if (yearParts && monthParts) return `${yearParts} ${monthParts}`;
  return yearParts || monthParts;
}
