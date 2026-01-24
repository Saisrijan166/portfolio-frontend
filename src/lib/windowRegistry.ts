// src/lib/windowRegistry.ts
import { appRegistry } from "@/lib/appRegistry";

export const windowRegistry = Object.fromEntries(
  Object.values(appRegistry).map((app) => [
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
