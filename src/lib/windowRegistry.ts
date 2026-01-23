// src/lib/windowRegistry.ts
import dynamic from "next/dynamic";
import { ComponentType } from "react";
import SettingsApp from '@/components/settings/SettingsShell';

export type WindowApp = {
    id: string;
    title: string;
    component: ComponentType<Record<string, unknown>>;
    defaultSize?: { width: number; height: number };
    resizable?: boolean;
};

export const windowRegistry: Record<string, WindowApp> = {
    home: {
        id: "home",
        title: "Home",
        component: dynamic(() => import("@/components/apps/HomeApp"), { ssr: false }),
        defaultSize: { width: 900, height: 600 }
    },

    about: {
        id: "about",
        title: "About",
        component: dynamic(() => import("@/components/apps/AboutApp"), { ssr: false }),
    },
    experience: {
        id: "experience",
        title: "Experience",
        component: dynamic(() => import("@/components/apps/ExperienceApp"), { ssr: false }),
    },

    projects: {
        id: "projects",
        title: "Projects",
        component: dynamic(() => import("@/components/apps/ProjectsApp"), { ssr: false }),
    },

    skills: {
        id: "skills",
        title: "Skills",
        component: dynamic(() => import("@/components/apps/SkillsApp"), { ssr: false }),
    },

    resume: {
        id: "resume",
        title: "Resume",
        component: dynamic(() => import("@/components/apps/ResumeApp"), { ssr: false }),
    },

    contact: {
        id: "contact",
        title: "Contact",
        component: dynamic(() => import("@/components/apps/ContactApp"), { ssr: false }),
    },

    show_apps: {
        id: "show_apps",
        title: "Show Apps",
        component: dynamic(() => import("@/components/apps/ShowAppsApp"), { ssr: false }),
    },

    settings: {
        id: 'settings',
        title: 'Settings',
        component: dynamic(() => import("@/components/settings/SettingsShell"), { ssr: false }),
    }

};
