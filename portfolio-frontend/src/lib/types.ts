export interface DockItem {
  id: string;
  title: string;
  icon: string; // svg path in public or icon name
  appWindowId?: string; // maps to window id
}
