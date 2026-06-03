import { PortfolioData } from '../../shared/types';
import { PolaroidItem, PolaroidContentIdentity, PolaroidContentExperience, PolaroidContentEducation, PolaroidContentProject, PolaroidContentSkillGroup, PolaroidContentCertification, PolaroidContentContact } from '../types';
import { ACCENT_COLORS } from '../constants';

export function mapPortfolioDataToPolaroids(data: PortfolioData): PolaroidItem[] {
  const items: PolaroidItem[] = [];

  if (data.identity) {
    items.push({
      id: 'identity-0',
      type: 'identity',
      title: data.identity.name || 'Identity',
      subtitle: 'Profile',
      content: {
        name: data.identity.name,
        roleTitle: data.identity.roleTitle,
        bio: data.about?.summary?.substring(0, 80) + '...' || null
      } as PolaroidContentIdentity,
      photoDate: new Date().toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      accentColor: ACCENT_COLORS.identity,
    });
  }

  data.experience?.forEach((exp, i) => {
    const yearRange = `${exp.startDate ? new Date(exp.startDate).getFullYear() : ''} - ${exp.current ? 'Present' : (exp.endDate ? new Date(exp.endDate).getFullYear() : '')}`;
    items.push({
      id: `experience-${i}`,
      type: 'experience',
      title: exp.company || 'Experience',
      subtitle: exp.roleTitle || '',
      content: {
        roleTitle: exp.roleTitle || '',
        company: exp.company || '',
        yearRange,
        responsibilities: exp.description ? exp.description.split('\\n').filter(r => r.trim().length > 0) : [],
      } as PolaroidContentExperience,
      photoDate: exp.startDate ? new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }) : '',
      accentColor: ACCENT_COLORS.experience,
    });
  });

  data.projects?.forEach((proj, i) => {
    items.push({
      id: `project-${i}`,
      type: 'project',
      title: proj.title || 'Project',
      subtitle: 'Portfolio',
      content: {
        name: proj.title || '',
        year: proj.date ? new Date(proj.date).getFullYear().toString() : '',
        liveLink: proj.linkUrl || undefined,
        overview: proj.description || '',
        techStack: proj.tags || [],
      } as PolaroidContentProject,
      photoDate: proj.date ? new Date(proj.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }) : '',
      accentColor: ACCENT_COLORS.project,
    });
  });

  data.education?.forEach((edu, i) => {
    const duration = `${edu.startDate ? new Date(edu.startDate).getFullYear() : ''} - ${edu.current ? 'Present' : (edu.endDate ? new Date(edu.endDate).getFullYear() : '')}`;
    items.push({
      id: `education-${i}`,
      type: 'education',
      title: edu.company || 'Education',
      subtitle: edu.roleTitle || 'Degree',
      content: {
        degree: edu.roleTitle || '',
        institute: edu.company || '',
        duration,
        scoreLabel: 'GPA',
        scoreValue: '', 
      } as PolaroidContentEducation,
      photoDate: edu.startDate ? new Date(edu.startDate).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }) : '',
      accentColor: ACCENT_COLORS.education,
    });
  });

  if (data.skills && data.skills.length > 0) {
    const skillGroups = data.skills.reduce((acc, skill) => {
      const cat = skill.category || 'General';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push({ name: skill.name || '', level: skill.proficiency || 50 });
      return acc;
    }, {} as Record<string, { name: string, level: number }[]>);
    
    Object.entries(skillGroups).forEach(([category, skills], i) => {
      items.push({
        id: `skill-group-${i}`,
        type: 'skill-group',
        title: category,
        subtitle: 'Skills',
        content: {
          category,
          skills,
        } as PolaroidContentSkillGroup,
        photoDate: new Date().toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        accentColor: ACCENT_COLORS['skill-group'],
      });
    });
  }

  data.certifications?.forEach((cert, i) => {
    items.push({
      id: `certification-${i}`,
      type: 'certification',
      title: cert.title || 'Certification',
      subtitle: cert.issuer || '',
      content: {
        title: cert.title || '',
        issuer: cert.issuer || '',
        issuedOn: cert.issueDate ? new Date(cert.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '',
      } as PolaroidContentCertification,
      photoDate: cert.issueDate ? new Date(cert.issueDate).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }) : '',
      accentColor: ACCENT_COLORS.certification,
    });
  });

  if (data.contact) {
    items.push({
      id: 'contact-0',
      type: 'contact',
      title: 'Contact',
      subtitle: 'Get in touch',
      content: {
        email: data.contact.email || null,
        github: data.contact.githubUrl || null,
        linkedin: data.contact.linkedinUrl || null,
        resumeAvailable: !!data.resume,
      } as PolaroidContentContact,
      photoDate: new Date().toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      accentColor: ACCENT_COLORS.contact,
    });
  }

  return items;
}
