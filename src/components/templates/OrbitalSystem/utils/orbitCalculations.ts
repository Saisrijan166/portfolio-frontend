import type { PortfolioData } from '../../shared/types';
import type { SkillDto } from '@/lib/portfolio.types';
import { OrbitalNode } from '../types';
import { TIERS } from '../constants';

export const calculateInitialNodes = (data: PortfolioData): OrbitalNode[] => {
  const nodes: OrbitalNode[] = [];

  // Group skills by category for moons
  const skillCategories = data.skills.reduce((acc: Record<string, SkillDto[]>, skill: SkillDto) => {
    const cat = (skill as any).category || 'Other';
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
    const size = Math.min(32, Math.max(20, 20 + skill.name.length * 0.5));
    const tier = TIERS.find(t => t.level === 1)!;
    const catSkills = skillCategories[(skill as any).category || 'Other'];
    const moons = catSkills.slice(1, 3); // Max 2 moons

    nodes.push({
      id: `skill-${skill.id}`,
      type: 'skill',
      data: skill,
      tier: 1,
      speed: tier.speed,
      radiusBase: tier.radiusPct,
      baseAngle: (i / mainSkills.length) * 360,
      label: skill.name,
      size,
      hasMoons: moons.length > 0,
      children: moons.map((m, mi) => ({
        id: `moon-${m.id}`,
        type: 'skill',
        data: m,
        tier: 1.1, // Moon tier
        speed: 3,
        radiusBase: 20, // Absolute px for moon radius
        baseAngle: (mi / moons.length) * 360,
        label: m.name,
        size: 8,
      }))
    });
  });

  // 2. Projects (Tier 2)
  data.projects.forEach((proj: any, i: number) => {
    const tier = TIERS.find(t => t.level === 2)!;
    nodes.push({
      id: `project-${proj.id}`,
      type: 'project',
      data: proj,
      tier: 2,
      speed: tier.speed,
      radiusBase: tier.radiusPct,
      baseAngle: (i / data.projects.length) * 360,
      label: proj.title,
      size: 40, // 36-44 avg
      hasRings: !!proj.techStack && proj.techStack.length > 3
    });
  });

  // 3. Experience (Tier 3)
  data.experience.forEach((exp: any, i: number) => {
    const tier = TIERS.find(t => t.level === 3)!;
    nodes.push({
      id: `exp-${exp.id}`,
      type: 'experience',
      data: exp,
      tier: 3,
      speed: tier.speed,
      radiusBase: tier.radiusPct,
      baseAngle: (i / data.experience.length) * 360,
      label: exp.company,
      size: 52 // 48-56 avg
    });
  });

  // 4. Education + Certs (Tier 4)
  const tier4Items = [
    ...data.education.map((e: any) => ({...e, isCert: false})), 
    ...data.certifications.map((c: any) => ({...c, isCert: true}))
  ];
  
  tier4Items.forEach((item: any, i: number) => {
    const tier = TIERS.find(t => t.level === 4)!;
    nodes.push({
      id: item.isCert ? `cert-${item.id}` : `edu-${item.id}`,
      type: item.isCert ? 'certification' : 'education',
      data: item as any,
      tier: 4,
      speed: tier.speed,
      radiusBase: tier.radiusPct,
      baseAngle: (i / tier4Items.length) * 360,
      label: item.isCert ? (item as any).title : (item as any).degree,
      size: item.isCert ? 28 : 44
    });
  });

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
    const angle = angles[node.id] || node.baseAngle;
    const rad = angle * (Math.PI / 180);
    const orbitRadius = node.radiusBase * radiusMultiplier;
    
    const x = centerX + Math.cos(rad) * orbitRadius;
    const y = centerY + Math.sin(rad) * orbitRadius;
    
    positions[node.id] = { x, y };

    // Calculate moon positions relative to planet
    if (node.children) {
      node.children.forEach(moon => {
        const moonAngle = angles[moon.id] || moon.baseAngle;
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
