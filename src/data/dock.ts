// src/data/dock.ts

import { appRegistry } from "@/lib/appRegistry";
import type { DockItem, DockShowApps } from "@/lib/types";

export const dockItems: DockItem[] = Object.values(appRegistry)
  .filter((app) => app.showInDock)
  .map((app) => ({
    id: app.id,
    title: app.title,
    icon: app.icon,
    appWindowId: `win-${app.id}`,
  }));

export const dockShowApps: DockShowApps = {
  id: "show_apps",
  title: appRegistry.show_apps.title,
  icon: appRegistry.show_apps.icon,
};

export const m_dockItems: DockItem[] = [
  ...dockItems.filter((item) => item.id !== "home"),
  dockShowApps,
];
