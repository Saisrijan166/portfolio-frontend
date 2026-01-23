// src/data/dock.ts
import type { DockItem, DockShowApps } from '@/lib/types';

export const dockItems: DockItem[] = [
  {
    id: 'home',
    title: 'Home',
    icon: '/dock_icons/home_icon.png',
    appWindowId: 'win-home'
  },
  {
    id: 'about',
    title: 'About',
    icon: '/dock_icons/about_iconn.png',
    appWindowId: 'win-about'
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: '/dock_icons/experience_iconn.png',
    appWindowId: 'win-experience'
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: '/dock_icons/projects_icon.png',
    appWindowId: 'win-projects'
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: '/dock_icons/skills_icon.png',
    appWindowId: 'win-skills'
  },
  {
    id: 'resume',
    title: 'Resume',
    icon: '/dock_icons/resume_icon.png',
    appWindowId: 'win-resume'
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: '/dock_icons/contact_icon.png',
    appWindowId: 'win-contact'
  },
  {
    id: 'settings',
    title: 'Settings',
    icon: '/dock_icons/settings_icon.png',
    appWindowId: 'win-settings'
  }
];

export const m_dockItems: DockItem[] = dockItems.filter(
  (item) => item.id !== 'home'
);

export const dockShowApps: DockShowApps = {
  id: 'show_apps',
  title: 'Show Apps',
  icon: '/icons/show_apps.png',
};
