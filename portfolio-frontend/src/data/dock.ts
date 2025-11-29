// src/data/dock.ts
import type { DockItem } from '@/lib/types';

export const dockItems: DockItem[] = [
   {
    id: 'home',
    title: 'Home',
    icon: '/public/dock_icons/home.png',
    appWindowId: 'win-home'
  },
  {
    id: 'about',
    title: 'About',
    icon: '/public/dock_icons/about.png',
    appWindowId: 'win-about'
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: '/public/dock_icons/experience.png',
    appWindowId: 'win-experience'
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: '/public/dock_icons/projects.png',
    appWindowId: 'win-projects'
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: '/public/dock_icons/skills.png',
    appWindowId: 'win-skills'
  },
  {
    id: 'resume',
    title: 'Resume',
    icon: '/public/dock_icons/projects.png',
    appWindowId: 'win-resume'
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: '/public/dock_icons/skills.png',
    appWindowId: 'win-contact'
  }
];
