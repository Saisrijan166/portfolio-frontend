// src/data/portfolioContent/experienceContent.ts

export const experienceContent = {
    header: {
        title: "Professional Experience",
        subtitle:
            "A showcase of my roles, responsibilities, achievements, and skills across past projects and positions ( click on each entry to expand details )",
    },

    experiences: [
        {
            id: "xyz",
            company: "Xyz",
            role: "AI Researcher",
            duration: "Jan 2023 – Present",

            startYear: 2025,
            endYear: 2026,

            isCurrent: true,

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
        },

        {
            id: "techcorp",
            company: "TechCorp",
            role: "Frontend Developer",
            duration: "Jun 2021 – Dec 2022",

            startYear: 2022,
            endYear: 2025,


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
            id: "startupx",
            company: "StartupX",
            role: "Intern Developer",
            duration: "Jan 2020 – May 2021",

            startYear: 2019,
            endYear: 2022,

            responsibilities: [
                "Built initial product MVP.",
                "Assisted in frontend and backend tasks.",
            ],

            achievements: ["MVP launched in 3 months."],

            skills: ["JavaScript", "Node.js", "MongoDB"],
        },
    ],

    actions: [
        { label: "View About . . .", appId: "about" },
        { label: "View Projects . . .", appId: "projects" },
        { label: "View Skills . . .", appId: "skills" },
        { label: "View Resume . . .", appId: "resume" },
        { label: "Contact Me . . .", appId: "contact" },
    ],
};
