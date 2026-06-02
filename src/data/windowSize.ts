// src/data/windowSize.ts

import { WindowSizeConfig } from '@/lib/types';

export const windowSizeMap: Record<string, WindowSizeConfig> = {
  home: {
    defaultSize: { width: 0.7, height: 0.7 },
    minSize: { width: 800, height: 600 }
  },

  about: {
    defaultSize: { width: 0.6, height: 0.65 },
    minSize: { width: 480, height: 420 }
  },

  account: {
    defaultSize: { width: 0.55, height: 0.72 },
    minSize: { width: 720, height: 560 }
  },

  widgets: {
    defaultSize: { width: 0.58, height: 0.72 },
    minSize: { width: 760, height: 560 }
  },

  experience: {
    defaultSize: { width: 0.55, height: 0.7 },
    minSize: { width: 700, height: 500 }
  },

  certifications: {
    defaultSize: { width: 0.58, height: 0.72 },
    minSize: { width: 760, height: 540 }
  },

  projects: {
    defaultSize: { width: 0.7, height: 0.75 },
    minSize: { width: 800, height: 550 }
  },

  skills: {
    defaultSize: { width: 0.7, height: 0.6 },
    minSize: { width: 520, height: 420 }
  },

  resume: {
    defaultSize: { width: 0.5, height: 0.75 },
    minSize: { width: 700, height: 600 }
  },

  contact: {
    defaultSize: { width: 0.45, height: 0.55 },
    minSize: { width: 420, height: 360 }
  },

  show_apps: {
    defaultSize: { width: 0.7, height: 0.8 },
    minSize: { width: 900, height: 600 }
  },
  
  settings: {
    defaultSize: { width: 0.7, height: 0.8 },
    minSize: { width: 900, height: 600 }
  },

  profile:{
    defaultSize: { width: 0.6, height: 0.6 },
    minSize: { width: 800, height: 500 }
  },

  appearance:{
    defaultSize: { width: 0.7, height: 0.8 },
    minSize: { width: 900, height: 600 }
  },

  templates:{
    defaultSize: { width: 0.7, height: 0.8 },
    minSize: { width: 900, height: 600 }
  },

  feedback:{
    defaultSize: { width: 0.6, height: 0.7 },
    minSize: { width: 800, height: 500 }
  },

  documentViewer: {
    defaultSize: { width: 0.5, height: 0.75 },
    minSize: { width: 700, height: 600 }
  },

  resume_ai: {
    defaultSize: { width: 0.6, height: 0.75 },
    minSize: { width: 700, height: 600 }
  },

  resume_generator: {
    defaultSize: { width: 0.55, height: 0.65 },
    minSize: { width: 600, height: 500 }
  },
};
