export const ADMIN_HEADERS = {
    ABOUT: {
        title: "About Editor",
        subtitle: "Manage how your About page appears on your portfolio.",
    },
    ACCOUNT: {
        title: "Account Center",
        subtitle: "Manage your login identity, password, and live portfolio address.",
    },
    CONTACT: {
        title: "Contact & Connections",
        subtitle: "Manage how people reach out to you",
    },
    EXPERIENCE: {
        title: "Experience Manager",
        subtitle: "Detailed track record of your career.",
    },
    PROJECTS: {
        title: "Project Portfolio",
        subtitle: "Showcase your best work and technical projects.",
    },
    PROFILE: {
        title: "Profile Settings",
        subtitle: "Edit your OS system identity — shown in the Profile app and system panels.",
    },
    RESUME: {
        title: "Resume Management",
        subtitle: "Update your resume document",
    },
    SKILLS: {
        title: "Skill Matrix",
        subtitle: "Define your technical capabilities and cognitive strengths.",
    },
    WIDGETS: {
        title: "Desktop Widgets",
        subtitle: "Manage the public desktop widgets shown on the portfolio home screen.",
    },
} as const;

export type AdminAppKey = keyof typeof ADMIN_HEADERS;
