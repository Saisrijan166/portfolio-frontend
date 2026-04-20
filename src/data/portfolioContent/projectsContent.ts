import { resolveAssetUrl } from "@/lib/publicUrls";

export type FileLinks = {
  live?: string;
  source?: string;
  pdf?: string;
};

export type Media = {
  video?: string;
  screenshots?: string[];
};

export type ProjectItem = {
  id: string;
  name: string;
  type: string;
  status: string;
  year: string;
  overview: string;
  techStack: string[];
  links?: FileLinks;
  media?: Media;
  research?: boolean;
};

export const projectsContent = {
  header: {
    title: "Projects Directory",
    subtitle: "Structured directory of builds and research.",
  },

  projects: [
    {
      id: "os-portfolio",
      name: "OS Portfolio",
      type: "System Application",
      status: "Production-Ready",
      year: "2026",
      overview: "Window-based OS portfolio system.",
      techStack: ["Next.js", "TypeScript", "Zustand"],
      links: {
        live: "https://example.com",
        source: "https://github.com/example",
      },
      media: {
        video: resolveAssetUrl("/media/demo.mp4"),
        screenshots: [
          resolveAssetUrl("/wallpapers/desktop/lockscreen_wallpaper.jpg"),
          resolveAssetUrl("/media/2.png"),
        ],
      },
    },
  ] as ProjectItem[],

  research: [
    {
      id: "ml-paper",
      name: "ML Optimization Study",
      type: "Research Paper",
      status: "Published",
      year: "2025",
      overview: "Research on performance optimization techniques.",
      techStack: ["Python", "TensorFlow"],
      links: {
        pdf: resolveAssetUrl("/documents/research.pdf"),
      },
    },
  ] as ProjectItem[],

  actions: [
    { label: "Contact Me . . .", appId: "contact" },
    { label: "Give Feedback . . .", appId: "feedback" },
  ],
};
