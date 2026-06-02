import type { PortfolioData } from "../shared/types";

export type NodeType = 'identity' | 'experience' | 'education' | 'project' | 'skill' | 'cert' | 'contact';

export interface ConstellationNode {
  id: string;
  type: NodeType;
  x: number;
  y: number;
  size: number;
  label: string;
  data: any; // Raw data item for this node
}

export interface ViewportState {
  panX: number;
  panY: number;
  zoom: number;
}
