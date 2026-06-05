import { PortfolioData } from '../../shared/types';
import {
  PolaroidItem,
  PolaroidContentIdentity,
  PolaroidContentExperience,
  PolaroidContentEducation,
  PolaroidContentProjects,
  PolaroidContentSkills,
  PolaroidContentCertifications,
  PolaroidContentContact,
} from '../types';
import { ACCENT_COLORS } from '../constants';

function today() {
  return new Date().toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

export function mapPortfolioDataToPolaroids(data: PortfolioData): PolaroidItem[] {
  const items: PolaroidItem[] = [];

  // ── 1. Identity ───────────────────────────────────────────────────────
  if (data.identity) {
    const summary = data.about?.bio ?? null;
    items.push({
      id: 'identity-0',
      type: 'identity',
      title: 'Developer Portfolio',
      subtitle: data.identity.roleTitle ?? '',
      content: {
        name:      data.identity.name      ?? '',
        roleTitle: data.identity.roleTitle ?? '',
        bio: summary
          ? (summary.length > 120 ? summary.substring(0, 120) + '…' : summary)
          : null,
      } as PolaroidContentIdentity,
      photoDate: today(),
      accentColor: ACCENT_COLORS.identity,
    });
  }

  // ── 2. Experience — ONE grouped card ─────────────────────────────────
  if (data.experience && data.experience.length > 0) {
    items.push({
      id: 'experience-0',
      type: 'experience',
      title: 'Experience & Work',
      subtitle: `${data.experience.length} positions`,
      content: {
        items: data.experience.map(exp => {
          return {
            roleTitle:       exp.roleTitle ?? '',
            company:         exp.company   ?? '',
            yearRange:       exp.duration ?? '',
            responsibilities: exp.responsibilities ?? [],
          };
        }),
      } as PolaroidContentExperience,
      photoDate: today(),
      accentColor: ACCENT_COLORS.experience,
    });
  }

  // ── 3. Projects — ONE grouped card ───────────────────────────────────
  if (data.projects && data.projects.length > 0) {
    items.push({
      id: 'projects-0',
      type: 'projects',
      title: 'Portfolio & Projects',
      subtitle: `${data.projects.length} projects`,
      content: {
        items: data.projects.map(p => ({
          name:      p.name        ?? '',
          year:      p.year        ?? '',
          liveLink:  p.liveLink || p.sourceLink || undefined,
          overview:  p.overview    ?? '',
          techStack: p.techStack   ?? [],
        })),
      } as PolaroidContentProjects,
      photoDate: today(),
      accentColor: ACCENT_COLORS.projects,
    });
  }

  // ── 4. Education — ONE grouped card ──────────────────────────────────
  if (data.education && data.education.length > 0) {
    items.push({
      id: 'education-0',
      type: 'education',
      title: 'Education',
      subtitle: `${data.education.length} qualifications`,
      content: {
        items: data.education.map(edu => {
          return {
            degree:    edu.degree    ?? '',
            institute: edu.institute ?? '',
            duration:  edu.duration  ?? '',
          };
        }),
      } as PolaroidContentEducation,
      photoDate: today(),
      accentColor: ACCENT_COLORS.education,
    });
  }

  // ── 5. Skills — ONE grouped card ─────────────────────────────────────
  if (data.skills && data.skills.length > 0) {
    const groupMap: Record<string, { name: string; level: number }[]> = {};
    data.skills.forEach(s => {
      const cat = s.domain ?? 'General';
      if (!groupMap[cat]) groupMap[cat] = [];
      groupMap[cat].push({ name: s.name ?? '', level: s.level ?? 0 });
    });
    items.push({
      id: 'skills-0',
      type: 'skills',
      title: 'Experience & Skills',
      subtitle: `${data.skills.length} skills`,
      content: {
        groups: Object.entries(groupMap).map(([category, skills]) => ({ category, skills })),
      } as PolaroidContentSkills,
      photoDate: today(),
      accentColor: ACCENT_COLORS.skills,
    });
  }

  // ── 6. Certifications — ONE grouped card ─────────────────────────────
  if (data.certifications && data.certifications.length > 0) {
    items.push({
      id: 'certifications-0',
      type: 'certifications',
      title: 'Certifications',
      subtitle: `${data.certifications.length} certs`,
      content: {
        items: data.certifications.map(c => ({
          title:    c.title    ?? '',
          issuer:   c.issuer   ?? '',
          issuedOn: c.issuedOn ?? '',
        })),
      } as PolaroidContentCertifications,
      photoDate: today(),
      accentColor: ACCENT_COLORS.certifications,
    });
  }

  // ── 7. Contact ────────────────────────────────────────────────────────
  if (data.contact || data.resume) {
    items.push({
      id: 'contact-0',
      type: 'contact',
      title: 'Contact',
      subtitle: 'Get in touch',
      content: {
        email:           data.contact?.primaryEmail ?? null,
        github:          data.contact?.professionalLinks?.find((l: any) => l.label.toLowerCase() === 'github')?.url ?? null,
        linkedin:        data.contact?.professionalLinks?.find((l: any) => l.label.toLowerCase() === 'linkedin')?.url ?? null,
        resumeAvailable: !!data.resume,
      } as PolaroidContentContact,
      photoDate: today(),
      accentColor: ACCENT_COLORS.contact,
    });
  }

  return items;
}
