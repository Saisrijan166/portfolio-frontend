import type { PortfolioData } from "../../shared/types";
import { CLUSTERS, NODE_SIZES } from "../constants";
import type { ConstellationNode } from "../types";

// Generate spiral coordinates to prevent overlap
function generateSpiral(centerX: number, centerY: number, index: number, total: number, baseSpacing: number = 100) {
  // Angle increases with index
  const goldenAngle = 137.5 * (Math.PI / 180);
  const angle = index * goldenAngle;
  // Radius increases with index to push items outward
  const radius = baseSpacing * Math.sqrt(index + 1) * 0.8;
  
  const x = centerX + Math.cos(angle) * radius;
  const y = centerY + Math.sin(angle) * radius;
  
  return { x, y };
}

export function mapPortfolioDataToNodes(data: PortfolioData): ConstellationNode[] {
  const nodes: ConstellationNode[] = [];

  // Identity Node
  nodes.push({
    id: 'identity-1',
    type: 'identity',
    x: CLUSTERS.identity.x,
    y: CLUSTERS.identity.y,
    size: NODE_SIZES.identity,
    label: data.identity.name ? data.identity.name.substring(0, 18) : 'Identity',
    data: data.identity
  });

  // Experience Nodes
  data.experience.forEach((exp, i) => {
    const pos = generateSpiral(CLUSTERS.experience.x, CLUSTERS.experience.y, i, data.experience.length, 120);
    nodes.push({
      id: `exp-${exp.id || i}`,
      type: 'experience',
      x: pos.x,
      y: pos.y,
      size: NODE_SIZES.experience,
      label: exp.company.substring(0, 18),
      data: exp
    });
  });

  // Education Nodes
  data.education.forEach((edu, i) => {
    const pos = generateSpiral(CLUSTERS.education.x, CLUSTERS.education.y, i, data.education.length, 120);
    nodes.push({
      id: `edu-${edu.id || i}`,
      type: 'education',
      x: pos.x,
      y: pos.y,
      size: NODE_SIZES.education,
      label: (edu.institute || edu.company).substring(0, 18),
      data: edu
    });
  });

  // Project Nodes
  data.projects.forEach((proj, i) => {
    const pos = generateSpiral(CLUSTERS.projects.x, CLUSTERS.projects.y, i, data.projects.length, 140);
    nodes.push({
      id: `proj-${proj.id || i}`,
      type: 'project',
      x: pos.x,
      y: pos.y,
      size: NODE_SIZES.project,
      label: proj.name.substring(0, 18),
      data: proj
    });
  });

  // Skill Nodes
  data.skills.forEach((skill, i) => {
    const pos = generateSpiral(CLUSTERS.skills.x, CLUSTERS.skills.y, i, data.skills.length, 80);
    const sizeRange = NODE_SIZES.skill.max - NODE_SIZES.skill.min;
    // Scale size by name length as proxy for importance, maxing out at 15 chars
    const lengthFactor = Math.min(skill.name.length / 15, 1);
    const size = NODE_SIZES.skill.min + sizeRange * lengthFactor;
    
    nodes.push({
      id: `skill-${skill.id || i}`,
      type: 'skill',
      x: pos.x,
      y: pos.y,
      size,
      label: skill.name.substring(0, 18),
      data: skill
    });
  });

  // Certification Nodes
  data.certifications.forEach((cert, i) => {
    const pos = generateSpiral(CLUSTERS.certifications.x, CLUSTERS.certifications.y, i, data.certifications.length, 100);
    nodes.push({
      id: `cert-${cert.id || i}`,
      type: 'cert',
      x: pos.x,
      y: pos.y,
      size: NODE_SIZES.cert,
      label: cert.title.substring(0, 18),
      data: cert
    });
  });

  // Contact Node
  if (data.contact) {
    nodes.push({
      id: 'contact-1',
      type: 'contact',
      x: CLUSTERS.contact.x,
      y: CLUSTERS.contact.y,
      size: NODE_SIZES.contact,
      label: 'Contact',
      data: {
        ...data.contact,
        resume: data.resume
      }
    });
  }

  return nodes;
}
