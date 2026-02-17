

import { useWindowManager } from "@/lib/windowManager";

export interface TipDefinition {
  id: string;
  message: string;
  trigger: "onLoad" | "idle" | "userType" | "windowCount" | "custom";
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
