// src/lib/windowRegistry.ts
import { allAppsRegistry } from "@/lib/appRegistry";

export const windowRegistry = Object.fromEntries(
  Object.values(allAppsRegistry).map((app) => [
    app.id,
    {
      id: app.id,
      title: app.title,
      component: app.component,
      defaultSize: app.defaultSize,
      resizable: app.resizable,
    },
  ])
);
