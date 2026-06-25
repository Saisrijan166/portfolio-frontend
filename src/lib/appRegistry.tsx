// src/lib/appRegistry.tsx

"use client";

import dynamic from "next/dynamic";
import { ComponentType } from "react";
import { AppBaseProps } from "@/lib/types";
import GlobalLoader from "@/components/system/GlobalLoader";
import { resolveAssetUrl } from "@/lib/publicUrls";

export type AppDefinition = {
  id: string;
  title: string;
  icon: string;
  component?: ComponentType<AppBaseProps>;
  defaultSize?: { width: number; height: number };
  resizable?: boolean;
  showInDock?: boolean;
  showInAppSwitcher?: boolean;
};

const loaderWrapper = (label: string) => (
  <div className="flex items-center justify-center h-full w-full">
    <GlobalLoader label={label} />
  </div>
);


// --- Core Apps (Shared between Public and Admin) ---
export const coreAppRegistry: Record<string, AppDefinition> = {

  show_apps: {
    id: "show_apps",
    title: "Show Other Apps",
    icon: resolveAssetUrl("/icons/show_apps_icon.png"),
    component: dynamic(() => import("@/components/apps/ShowAppsApp"), {
      loading: () => loaderWrapper("Opening apps . . ."),
      ssr: false,
    }),
    showInDock: false,
    showInAppSwitcher: false,
  },

  appearance: {
    id: "appearance",
    title: "Appearance",
    icon: resolveAssetUrl("/icons/wallpaper_icon.png"),
    component: dynamic(() => import("@/components/apps/AppearanceApp"), {
      loading: () => loaderWrapper("Opening appearance . . ."),
      ssr: false,
    }),
    showInAppSwitcher: true,
  },

  feedback: {
    id: "feedback",
    title: "Rating & Feedback",
    icon: resolveAssetUrl("/icons/feedback_icon.png"),
    component: dynamic(() => import("@/components/apps/FeedbackApp"), {
      loading: () => loaderWrapper("Opening rating & feedback . . ."),
      ssr: false,
    }),
    showInAppSwitcher: true,
  },

  help: {
    id: "help",
    title: "Help",
    icon: resolveAssetUrl("/icons/help_icon2.png"),
    component: dynamic(() => import("@/components/apps/HelpApp"), {
      loading: () => loaderWrapper("Opening help . . ."),
      ssr: false,
    }),
    showInAppSwitcher: true,
  },

  activities: {
    id: "activities",
    title: "Activities",
    icon: resolveAssetUrl("/icons/desktop_activities_icon.png"),
    showInAppSwitcher: true,
  },

  documentViewer: {
    id: "documentViewer",
    title: "Document Viewer",
    icon: resolveAssetUrl("/icons/document_viewer_icon.png"),
    component: dynamic(() => import("@/components/apps/PdfViewerApp"), {
      loading: () => loaderWrapper("Opening document viewer . . ."),
      ssr: false,
    }),
    showInAppSwitcher: true,
  },

};




// --- Public / Viewing Apps ---
export const publicAppRegistry: Record<string, AppDefinition> = {

  ...coreAppRegistry,

  home: {
    id: "home",
    title: "Home",
    icon: resolveAssetUrl("/dock_icons/home_icon.png"),
    defaultSize: { width: 900, height: 600 },
    showInDock: true,
    showInAppSwitcher: true,
  },

  about: {
    id: "about",
    title: "About",
    icon: resolveAssetUrl("/dock_icons/about_iconn.png"),
    component: dynamic(() => import("@/components/apps/AboutApp"), {
      loading: () => loaderWrapper("Opening about . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  experience: {
    id: "experience",
    title: "Experience",
    icon: resolveAssetUrl("/dock_icons/experience_iconn.png"),
    component: dynamic(() => import("@/components/apps/ExperienceApp"), {
      loading: () => loaderWrapper("Opening experience . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  projects: {
    id: "projects",
    title: "Projects",
    icon: resolveAssetUrl("/dock_icons/projects_icon.png"),
    component: dynamic(() => import("@/components/apps/ProjectsApp"), {
      loading: () => loaderWrapper("Opening projects . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  skills: {
    id: "skills",
    title: "Skills",
    icon: resolveAssetUrl("/dock_icons/skills_icon.png"),
    component: dynamic(() => import("@/components/apps/SkillsApp"), {
      loading: () => loaderWrapper("Opening skills . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  resume: {
    id: "resume",
    title: "Resume",
    icon: resolveAssetUrl("/dock_icons/resume_icon.png"),
    component: dynamic(() => import("@/components/apps/ResumeApp"), {
      loading: () => loaderWrapper("Opening resume . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  certifications: {
    id: "certifications",
    title: "Certifications & Achievements",
    icon: resolveAssetUrl("/icons/achievements_icon.png"),
    component: dynamic(() => import("@/components/apps/CertificationsApp"), {
      loading: () => loaderWrapper("Opening certifications . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  contact: {
    id: "contact",
    title: "Contact",
    icon: resolveAssetUrl("/dock_icons/contact_icon.png"),
    component: dynamic(() => import("@/components/apps/ContactApp"), {
      loading: () => loaderWrapper("Opening contact . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  settings: {
    id: "settings",
    title: "Settings",
    icon: resolveAssetUrl("/dock_icons/settings_icon.png"),
    component: dynamic(() => import("@/components/settings/SettingsShell"), {
      loading: () => loaderWrapper("Opening settings . . ."),
      ssr: false,
    }),
    defaultSize: { width: 1000, height: 700 },
    showInDock: true,
    showInAppSwitcher: true,
  },

  profile: {
    id: "profile",
    title: "Profile",
    icon: resolveAssetUrl("/icons/profile_icon.png"),
    component: dynamic(() => import("@/components/apps/ProfileApp"), {
      loading: () => loaderWrapper("Opening profile . . ."),
      ssr: false,
    }),
    showInAppSwitcher: true,
  },

};



// --- Admin / Editing Apps ---
export const adminAppRegistry: Record<string, AppDefinition> = {

  ...coreAppRegistry,

  widgets: {
    id: "widgets",
    title: "Widgets ( dashboard )",
    icon: resolveAssetUrl("/icons/widgets_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/WidgetsAdminApp"), {
      loading: () => loaderWrapper("Opening widgets manager . . ."),
      ssr: false,
    }),
    showInDock: false,
    showInAppSwitcher: true,
  },

  account: {
    id: "account",
    title: "Account",
    icon: resolveAssetUrl("/icons/account_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/AccountAdminApp"), {
      loading: () => loaderWrapper("Opening account center . . ."),
      ssr: false,
    }),
    showInDock: false,
    showInAppSwitcher: true,
  },

  home: {
    id: "home",
    title: "Home",
    icon: resolveAssetUrl("/dock_icons/home_icon.png"),
    defaultSize: { width: 900, height: 600 },
    showInDock: true,
    showInAppSwitcher: true,
  },

  templates: {
    id: "templates",
    title: "Portfolio Templates",
    icon: resolveAssetUrl("/icons/templates_iconn.png"),
    component: dynamic(() => import("@/components/apps/admin/TemplatesAdminApp"), {
      loading: () => loaderWrapper("Opening portfolio template selector . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  about: {
    id: "about",
    title: "About ( dashboard )",
    icon: resolveAssetUrl("/dock_icons/about_iconn.png"),
    component: dynamic(() => import("@/components/apps/admin/AboutAdminApp"), {
      loading: () => loaderWrapper("Opening about editor . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  experience: {
    id: "experience",
    title: "Experience ( dashboard )",
    icon: resolveAssetUrl("/dock_icons/experience_iconn.png"),
    component: dynamic(() => import("@/components/apps/admin/ExperienceAdminApp"), {
      loading: () => loaderWrapper("Opening experience manager . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  projects: {
    id: "projects",
    title: "Projects ( dashboard )",
    icon: resolveAssetUrl("/dock_icons/projects_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/ProjectsAdminApp"), {
      loading: () => loaderWrapper("Opening projects manager . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  skills: {
    id: "skills",
    title: "Skills ( dashboard )",
    icon: resolveAssetUrl("/dock_icons/skills_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/SkillsAdminApp"), {
      loading: () => loaderWrapper("Opening skills manager . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  resume: {
    id: "resume",
    title: "Resume ( dashboard )",
    icon: resolveAssetUrl("/dock_icons/resume_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/ResumeAdminApp"), {
      loading: () => loaderWrapper("Opening resume editor . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  certifications: {
    id: "certifications",
    title: "Certifications & Achievements ( dashboard )",
    icon: resolveAssetUrl("/icons/achievements_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/CertificationsAdminApp"), {
      loading: () => loaderWrapper("Opening certifications manager . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  contact: {
    id: "contact",
    title: "Contact ( dashboard )",
    icon: resolveAssetUrl("/dock_icons/contact_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/ContactAdminApp"), {
      loading: () => loaderWrapper("Opening contact editor . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  

  profile: {
    id: "profile",
    title: "Profile",
    icon: resolveAssetUrl("/icons/profile_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/ProfileAdminApp"), {
      loading: () => loaderWrapper("Opening profile editor . . ."),
      ssr: false,
    }),
    showInDock: true,
    showInAppSwitcher: true,
  },

  settings: {
    id: "settings",
    title: "Settings",
    icon: resolveAssetUrl("/dock_icons/settings_icon.png"),
    component: dynamic(() => import("@/components/settings/SettingsShell"), {
      loading: () => loaderWrapper("Opening settings . . ."),
      ssr: false,
    }),
    defaultSize: { width: 1000, height: 700 },
    showInDock: true,
    showInAppSwitcher: true,
  },

  resume_ai: {
    id: "resume_ai",
    title: "Resume AI",
    icon: resolveAssetUrl("/dock_icons/resume_ai_icon.png"),
    component: dynamic(() => import("@/components/apps/admin/ResumeAIApp"), {
      loading: () => loaderWrapper("Opening resume AI . . ."),
      ssr: false,
    }),
    showInDock: false,
    showInAppSwitcher: true,
  },

  resume_generator: {
    id: "resume_generator",
    title: "Resume Generator",
    icon: resolveAssetUrl("/dock_icons/resume_gen_icon.png"),
    component: dynamic(() => import("@/components/apps/ResumeGeneratorApp"), {
      loading: () => loaderWrapper("Opening resume generator . . ."),
      ssr: false,
    }),
    showInDock: false,
    showInAppSwitcher: true,
  },

  superadmin_users: {
    id: "superadmin_users",
    title: "SuperAdmin Users",
    icon: resolveAssetUrl("/icons/superadmin_users.png"),
    component: dynamic(() => import("@/components/apps/admin/SuperAdminUsersApp"), {
      loading: () => loaderWrapper("Opening SuperAdmin . . ."),
      ssr: false,
    }),
    defaultSize: { width: 1000, height: 700 },
    showInDock: true,
    showInAppSwitcher: true,
  },

};

// --- All Apps (Combined for Window Manager Metadata) ---
export const allAppsRegistry: Record<string, AppDefinition> = {
  ...publicAppRegistry,
  ...adminAppRegistry,
};

// Default export for backward compatibility where needed
export const appRegistry = publicAppRegistry;
