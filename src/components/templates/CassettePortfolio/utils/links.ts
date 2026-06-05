import type { ContactDto } from '@/lib/portfolio.types';

export function findProfessionalLink(
  contact: ContactDto | null | undefined,
  label: string
): string | undefined {
  return contact?.professionalLinks?.find(
    (link) => link.label.toLowerCase() === label.toLowerCase()
  )?.url;
}
