import type { PortfolioData } from '../../shared/types';
import type { CertificationAchievementDto, ContactDto, ExperienceDto, ProjectDto, SkillDto } from '@/lib/portfolio.types';
import { OrbitalNode } from '../types';
import { TIERS } from '../constants';

const textOrFallback = (value: unknown, fallback: string): string => {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
};

type Tier4Item =
  | (ExperienceDto & { isCert: false })
  | (CertificationAchievementDto & { isCert: true });

interface ContactNodeData {
  contact: PortfolioData['contact'];
  resume: PortfolioData['resume'];
}

export const calculateInitialNodes = (data: PortfolioData): OrbitalNode[] => {
  const nodes: OrbitalNode[] = [];

  // Group skills by domain for moons
  const skillCategories = data.skills.reduce((acc: Record<string, SkillDto[]>, skill: SkillDto) => {
    const cat = textOrFallback(skill.domain, 'Other');
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  // 1. Skills (Tier 1)
  const mainSkills: SkillDto[] = [];
  Object.values(skillCategories).forEach(catSkills => {
    if (catSkills.length > 0) {
      mainSkills.push(catSkills[0]); // First skill is planet
    }
  });

  mainSkills.forEach((skill, i) => {
    const domain = textOrFallback(skill.domain, 'Other');
    const skillLabel = domain;
    const size = Math.min(38, Math.max(24, 22 + skillLabel.length * 0.45));
    const tier = TIERS.find(t => t.level === 1)!;
    const catSkills = skillCategories[domain];
    const moons = catSkills.slice(0, 4);

    nodes.push({
      id: `skill-domain-${domain.toLowerCase().replace(/[^a-z0-9]+/g, '-') || i}`,
      type: 'skill',
      data: {
        ...skill,
        name: domain,
        domain,
        skills: catSkills,
      },
      tier: 1,
      speed: tier.speed,
      radiusBase: tier.radiusPct,
      baseAngle: (i / mainSkills.length) * 360,
      label: skillLabel,
      size,
      hasMoons: moons.length > 1,
      children: moons.map((m, mi) => ({
        id: `moon-${m.id}`,
        type: 'skill',
        data: m,
        tier: 1.1, // Moon tier
        speed: 3,
        radiusBase: 20, // Absolute px for moon radius
        baseAngle: (mi / moons.length) * 360,
        label: textOrFallback(m.name, 'Skill'),
        size: 8,
      }))
    });
  });

  // 2. Projects (Tier 2)
  data.projects.forEach((proj: ProjectDto, i: number) => {
    const tier = TIERS.find(t => t.level === 2)!;
    nodes.push({
      id: `project-${proj.id}`,
      type: 'project',
      data: proj,
      tier: 2,
      speed: tier.speed,
      radiusBase: tier.radiusPct,
      baseAngle: (i / data.projects.length) * 360,
      label: textOrFallback(proj.name, 'Project'),
      size: 40, // 36-44 avg
      hasRings: !!proj.techStack && proj.techStack.length > 3
    });
  });

  // 3. Experience (Tier 3)
  data.experience.forEach((exp: ExperienceDto, i: number) => {
    const tier = TIERS.find(t => t.level === 3)!;
    nodes.push({
      id: `exp-${exp.id}`,
      type: 'experience',
      data: exp,
      tier: 3,
      speed: tier.speed,
      radiusBase: tier.radiusPct,
      baseAngle: (i / data.experience.length) * 360,
      label: textOrFallback(exp.company || exp.roleTitle, 'Experience'),
      size: 52 // 48-56 avg
    });
  });

  // 4. Education + Certs (Tier 4)
  const tier4Items: Tier4Item[] = [
    ...data.education.map((e: ExperienceDto) => ({ ...e, isCert: false as const })), 
    ...data.certifications.map((c: CertificationAchievementDto) => ({ ...c, isCert: true as const }))
  ];
  
  tier4Items.forEach((item: Tier4Item, i: number) => {
    const tier = TIERS.find(t => t.level === 4)!;
    nodes.push({
      id: item.isCert ? `cert-${item.id}` : `edu-${item.id}`,
      type: item.isCert ? 'certification' : 'education',
      data: item,
      tier: 4,
      speed: tier.speed,
      radiusBase: tier.radiusPct,
      baseAngle: (i / tier4Items.length) * 360,
      label: item.isCert
        ? textOrFallback(item.title, 'Certification')
        : textOrFallback(item.degree || item.institute, 'Education'),
      size: item.isCert ? 28 : 44
    });
  });

  // 5. Contact (special outer node)
  if (data.contact) {
    const tier = TIERS.find(t => t.level === 4)!;
    const contactAngle = tier4Items.length > 0
      ? ((tier4Items.length) / (tier4Items.length + 1)) * 360
      : 180;
    nodes.push({
      id: 'contact-node',
      type: 'contact' as any,
      data: {
        contact: data.contact,
        resume: data.resume,
      } as any,
      tier: 4,
      speed: tier.speed,
      radiusBase: tier.radiusPct + 0.06,
      baseAngle: contactAngle,
      label: 'Contact',
      size: 36,
    });
  }

  return nodes;
};

export const calculatePositions = (
  nodes: OrbitalNode[],
  angles: Record<string, number>,
  centerX: number,
  centerY: number,
  radiusMultiplier: number
): Record<string, {x: number, y: number}> => {
  const positions: Record<string, {x: number, y: number}> = {};

  nodes.forEach(node => {
    const angle = angles[node.id] ?? node.baseAngle;
    const rad = angle * (Math.PI / 180);
    const orbitRadius = node.radiusBase * radiusMultiplier;
    
    const x = centerX + Math.cos(rad) * orbitRadius;
    const y = centerY + Math.sin(rad) * orbitRadius;
    
    positions[node.id] = { x, y };

    // Calculate moon positions relative to planet
    if (node.children) {
      node.children.forEach(moon => {
        const moonAngle = angles[moon.id] ?? moon.baseAngle;
        const moonRad = moonAngle * (Math.PI / 180);
        
        // Moons use absolute pixel radius, not relative to screen size
        const mX = x + Math.cos(moonRad) * moon.radiusBase;
        const mY = y + Math.sin(moonRad) * moon.radiusBase;
        
        positions[moon.id] = { x: mX, y: mY };
      });
    }
  });

  return positions;
};
