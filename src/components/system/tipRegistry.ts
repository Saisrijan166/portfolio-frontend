// src/components/system/tipRegistry.ts

import { getOsName } from "@/lib/osName";

import { useWindowManager } from "@/lib/windowManager";

export interface TipDefinition {
  id: string;
  message: string;
  trigger: string;
  delay?: number;
  duration?: number;
  priority?: "low" | "normal" | "high";
  condition?: () => boolean;
}

export const IDLE_TIPS = [
  "Need help? Try opening any app 🔐",
  "Looks like you're exploring 👀",
  "Not sure where to start? Show Apps 🔎 discover all apps",
  "This OS is fully custom-built, explore freely 😊",
];

export const getTipRegistry = (): TipDefinition[] => [
  {
    id: "welcome-os",
    message: `WELCOME TO ${getOsName().toUpperCase()}`,
    trigger: "onLoad",
    delay: 10000,
    priority: "high"
  },
  {
    id: "show-apps",
    message: "Tip: Every click 👆 reveals something new 🎁",
    trigger: "onLoad",
    delay: 25000,
    duration: 4000,
  },
  {
    id: "theme-switch",
    message: "Tip: Try changing themes",
    trigger: "onLoad",
    delay: 45000,
  },
  {
    id: "wp-switch",
    message: "Tip: Try changing wallpapers",
    trigger: "onLoad",
    delay: 80000,
  },
  {
    id: "feedback-reminder",
    message: "Enjoying the experience? Leave feedback anytime",
    trigger: "onLoad",
    delay: 250000,
  },
  // {
  //   id: "contact-direct",
  //   message: "Want to connect? Contact is one click away",
  //   trigger: "onLoad",
  //   delay: 150000,
  // },

  /* ---------------------------------- */
  /* WINDOW COUNT (custom trigger) */
  /* ---------------------------------- */

  {
    id: "first-window",
    message: "Tip: shift + ↑ to maximize",
    trigger: "custom",
    duration: 3000,
    delay: 5000,
    condition: () => {
      return Object.keys(useWindowManager.getState().windows).length === 1;
    }
  },
  {
    id: "explorer-mode",
    message: "You love exploring apps! keep going",
    trigger: "custom",
    duration: 3000,
    delay: 3000,
    condition: () => {
      return Object.keys(useWindowManager.getState().windows).length >= 6;
    }
  },
  // {
  //   id: "window-drag",
  //   message: "You can drag windows around the desktop.",
  //   trigger: "custom",
  //   condition: () => {
  //     return Object.keys(useWindowManager.getState().windows).length >= 1;
  //   }
  // },

  /* ---------------------------------- */
  /* APP DISCOVERY */
  /* ---------------------------------- */

  {
    id: "showapps-search",
    message: "Tip: You can search apps instantly here",
    trigger: "custom",
    priority: "normal",
    delay: 5000,
    condition: () => {
      return Object.values(
        useWindowManager.getState().windows
      ).some(w => w.appId === "show_apps");
    }
  },

  {
    id: "resume-open",
    message: "You can preview and download my resume",
    trigger: "custom",
    priority: "normal",
    delay: 5000,
    condition: () => {
      return Object.values(
        useWindowManager.getState().windows
      ).some(w => w.appId === "resume");
    }
  },

  {
    id: "contacts-open1",
    message: "Say hello 👋",
    trigger: "custom",
    priority: "normal",
    delay: 5000,
    condition: () => {
      return Object.values(
        useWindowManager.getState().windows
      ).some(w => w.appId === "contact");
    }
  },

  {
    id: "contacts-open2",
    message: "Have something in mind? Let’s talk",
    trigger: "custom",
    priority: "normal",
    delay: 20000,
    condition: () => {
      return Object.values(
        useWindowManager.getState().windows
      ).some(w => w.appId === "contact");
    }
  },

  {
    id: "settings",
    message: "Customize your settings: Not just UI, fully functional. Every switch changes something",
    trigger: "custom",
    priority: "normal",
    delay: 5000,
    duration: 10000,
    condition: () =>
      Object.values(useWindowManager.getState().windows)
        .some(w => w.appId === "settings")
  },

  {
    id: "appearance-creative",
    message: "Change the vibe",
    trigger: "custom",
    priority: "normal",
    delay: 5000,
    condition: () =>
      Object.values(useWindowManager.getState().windows)
        .some(w => w.appId === "appearance")
  },

  {
    id: "whole-os",
    message: "Running the whole OS, I see",
    trigger: "custom",
    condition: () =>
      Object.keys(useWindowManager.getState().windows).length >= 10
  }

  // {
  //   id: "pdf-shortcut",
  //   message: "You can open documents from multiple apps.",
  //   trigger: "custom",
  //   condition: () =>
  //     Object.values(useWindowManager.getState().windows)
  //       .some(w => w.appId === "documentViewer")
  // },

  // {
  //   id: "multi-tasking",
  //   message: "You’re multitasking like a pro",
  //   trigger: "custom",
  //   condition: () =>
  //     Object.keys(useWindowManager.getState().windows).length >= 10
  // }

  // {
  //   id: "projects-open",
  //   message: "Projects are structured like folders. Dive in.",
  //   trigger: "custom",
  //   condition: () => {
  //     return Object.values(
  //       useWindowManager.getState().windows
  //     ).some(w => w.appId === "projects");
  //   }
  // },

  // {
  //   id: "experience-open",
  //   message: "Experience timeline is interactive.",
  //   trigger: "custom",
  //   condition: () => {
  //     return Object.values(
  //       useWindowManager.getState().windows
  //     ).some(w => w.appId === "experience");
  //   }
  // },

];
