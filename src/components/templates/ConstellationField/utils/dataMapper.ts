import type { PortfolioData } from "../../shared/types";
import { CLUSTERS, NODE_SIZES } from "../constants";
import type { ConstellationNode, NodeType } from "../types";

// Seeded random number generator
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function generateScatter(centerX: number, centerY: number, seed: number) {
  const x = centerX + (seededRandom(seed) - 0.5) * 300;
  const y = centerY + (seededRandom(seed + 1) - 0.5) * 200;
  return { x, y };
}

export function mapPortfolioDataToNodes(data: PortfolioData): ConstellationNode[] {
  const nodes: ConstellationNode[] = [];
  let seedIndex = 1;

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
    const pos = generateScatter(CLUSTERS.experience.x, CLUSTERS.experience.y, seedIndex++);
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
    const pos = generateScatter(CLUSTERS.education.x, CLUSTERS.education.y, seedIndex++);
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
    const pos = generateScatter(CLUSTERS.projects.x, CLUSTERS.projects.y, seedIndex++);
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
    const pos = generateScatter(CLUSTERS.skills.x, CLUSTERS.skills.y, seedIndex++);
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
    const pos = generateScatter(CLUSTERS.certifications.x, CLUSTERS.certifications.y, seedIndex++);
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
      data: data.contact
    });
  }

  return nodes;
}
