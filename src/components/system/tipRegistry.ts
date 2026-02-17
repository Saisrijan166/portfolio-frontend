

import { useWindowManager } from "@/lib/windowManager";

export interface TipDefinition {
  id: string;
  message: string;
  trigger: string;
  delay?: number;
  condition?: () => boolean;
}

export const tipRegistry: TipDefinition[] = [
  {
    id: "theme-switch",
    message: "Tip: Try switching themes",
    trigger: "onLoad",
    delay: 10000,
  },
  {
    id: "feedback-reminder",
    message: "Enjoying the experience? Leave feedback anytime.",
    trigger: "onLoad",
    delay: 200000,
  },

  {
    id: "showapps-search",
    message: "Tip: You can search apps instantly from here.",
    trigger: "showAppsOpen",
  },
  {
    id: "showapps-home",
    message: "Tip: Click Home to minimize all windows.",
    trigger: "showAppsOpen",
  },
  {
    id: "showapps-hover",
    message: "Hover over apps to see their names.",
    trigger: "showAppsOpen",
  },



  // {
  //   id: "explorer-mode",
  //   message: "You love exploring apps!",
  //   trigger: "custom",
  //   condition: () => {
  //     const totalOpened =
  //       useWindowManager.getState().totalOpenedCount;
  //     return totalOpened >= 3;
  //   },
  // }

];
