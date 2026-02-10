// src/data/portfolioContent/skillsContent.ts

export type SkillItem = {
    name: string;
    level: string;
};

export type SkillDomain = {
    domain: string;
    skills: SkillItem[];
};

export type MetaSkill = {
    name: string;
    description: string;
};

export const skillsContent = {
    header: {
        title: "Skills Overview",
        subtitle:
            "A structured overview of my core technical competencies and system-level skills, organized by domain and maturity.",
    },

    coreSkillDomains: [
        {
            domain: "Frontend Engineering",
            skills: [
                { name: "React", level: "Production-Ready" },
                { name: "Next.js", level: "Advanced" },
                { name: "TypeScript", level: "Advanced" },
                { name: "Tailwind CSS", level: "Production-Ready" },
                { name: "Framer Motion", level: "Confident" },
            ],
        },
        {
            domain: "Backend & Systems",
            skills: [
                { name: "Node.js", level: "Advanced" },
                { name: "REST APIs", level: "Production-Ready" },
                { name: "Authentication Systems", level: "Advanced" },
                { name: "Database Design", level: "Confident" },
            ],
        },
        {
            domain: "Architecture & OS Thinking",
            skills: [
                { name: "State Management", level: "Advanced" },
                { name: "Modular App Architecture", level: "Production-Ready" },
                { name: "Performance Optimization", level: "Advanced" },
            ],
        },
    ] as SkillDomain[],

    metaSkills: [
        {
            name: "System Thinking",
            description:
                "Approach problems holistically, considering architecture, data flow, and long-term maintainability rather than isolated features.",
        },
        {
            name: "Problem Decomposition",
            description:
                "Break complex requirements into clear, solvable units that map cleanly to components, services, or system layers.",
        },
        {
            name: "Product Sense",
            description:
                "Balance technical decisions with user impact, usability, and real-world constraints.",
        },
        {
            name: "Technical Communication",
            description:
                "Explain complex technical ideas clearly to both technical and non-technical stakeholders.",
        },
        {
            name: "UX Sensitivity",
            description:
                "Make engineering decisions with attention to interaction quality, visual hierarchy, and user comfort.",
        },
    ] as MetaSkill[],

    actions: [
        { label: "View About . . .", appId: "about" },
        { label: "View Experience . . .", appId: "experience" },
        { label: "View Projects . . .", appId: "projects" },
        { label: "View Resume . . .", appId: "resume" },
        { label: "Contact Me . . .", appId: "contact" },
    ],
};
