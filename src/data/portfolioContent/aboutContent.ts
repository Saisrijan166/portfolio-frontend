// src/data/aboutContent.ts

import { resolveAssetUrl } from "@/lib/publicUrls";

export const aboutContent = {
    profile: {
        name: "Name",
        role: "Full-Stack Developer • Creative Technologist",
        bio: "I design and build thoughtful digital experiences with a strong focus on performance, clarity, and real-world usability.",
        image: resolveAssetUrl("/dock_icons/about_iconn.png"),
    },

    info: [
        {
            id: "location",
            label: "Location",
            value: "India",
            icon: "MapPin",
        },
        {
            id: "experience",
            label: "Experience",
            value: "3+ Years",
            icon: "Briefcase",
        },
        {
            id: "availability",
            label: "Availability",
            value: "Open to opportunities",
            icon: "Calendar",
        },
    ],

    about: [
        "I’m a developer who enjoys building systems that feel intuitive, scalable, and well-crafted. My work sits at the intersection of engineering and design, where clean architecture meets thoughtful user experience.",
        "Over the years, I’ve worked on web platforms, interactive interfaces, and developer-focused tools, always aiming to create solutions that are both reliable and enjoyable to use.",
    ],

    principles: [
        {
            title: "Clarity First",
            description:
                "Simple interfaces and readable code over unnecessary complexity.",
        },
        {
            title: "System Thinking",
            description:
                "Designing components and workflows that scale naturally.",
        },
        {
            title: "User-Driven",
            description:
                "Every decision is guided by real usage and context.",
        },
    ],

    // education: [
    //     {
    //         level: "Graduation",
    //         institute: "Chandigarh University",
    //         location: "Gharuan, Punjab, India",
    //         degree: "Bachelor of Computer Science Engineering",
    //         scoreLabel: "GPA",
    //         scoreValue: "8.3",
    //         duration: "2021 – 2025",
    //     },
    //     {
    //         level: "Intermediate",
    //         institute: "Narayana Junior College",
    //         location: "Hyderabad, Telangana, India",
    //         degree: "Intermediate (State Board)",
    //         scoreLabel: "Percentage",
    //         scoreValue: "94%",
    //         duration: "2019 – 2021",
    //     },
    //     {
    //         level: "School",
    //         institute: "Don Bosco High School",
    //         location: "Ramannapet, Telangana, India",
    //         degree: "Matriculation (SSC)",
    //         scoreLabel: "Score",
    //         scoreValue: "9.8 / 10",
    //         duration: "2018 – 2019",
    //     },
    // ],

    actions: [
        { label: "View Experience . . .", appId: "experience" },
        { label: "View Projects . . .", appId: "projects" },
        { label: "View Skills . . .", appId: "skills" },
        { label: "View Resume . . .", appId: "resume" },
        { label: "Contact Me . . .", appId: "contact" },
    ],
};
