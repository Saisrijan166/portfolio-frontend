// src/data/portfolioContent/experienceContent.ts

export type ExperienceEntry = {
    company: string;
    role: string;
    duration: string;
    responsibilities: string[];
    achievements: string[];
    skills: string[];
    isCurrent?: boolean; // highlights the active role
};

export const experienceData: ExperienceEntry[] = [
    {
        company: "Xyz",
        role: "AI Researcher",
        duration: "Jan 2023 - Present",
        responsibilities: [
            "Developed advanced NLP models.",
            "Optimized machine learning pipelines.",
            "Conducted research on AI safety and ethics.",
        ],
        achievements: [
            "Published 3 research papers in top AI conferences.",
            "Reduced model training time by 30%.",
        ],
        skills: ["Python", "Machine Learning", "NLP", "PyTorch"],
        isCurrent: true,
    },
    {
        company: "TechCorp",
        role: "Frontend Developer",
        duration: "Jun 2021 - Dec 2022",
        responsibilities: [
            "Designed responsive UI components.",
            "Integrated APIs and optimized performance.",
            "Collaborated with UX team to improve design system.",
        ],
        achievements: [
            "Launched company-wide dashboard used by 2000+ employees.",
            "Improved page load time by 40%.",
        ],
        skills: ["React", "TypeScript", "TailwindCSS", "Next.js"],
    },
    {
        company: "StartupX",
        role: "Intern Developer",
        duration: "Jan 2020 - May 2021",
        responsibilities: [
            "Built initial product MVP.",
            "Assisted in frontend and backend tasks.",
        ],
        achievements: ["MVP launched in 3 months."],
        skills: ["JavaScript", "Node.js", "MongoDB"],
    },
];
