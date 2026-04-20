import { SpotlightStep } from "@/store/useSpotlightStore";

export const PUBLIC_TOUR_STEPS: SpotlightStep[] = [
    {
        target: "desktop-topbar",
        title: "OS TopBar",
        message: "This is your primary navigation and status area. It houses system-wide controls and accessibility features.",
        placement: "bottom"
    },
    {
        target: "desktop-dock",
        title: "Application Dock",
        message: "Inspired by modern operating systems, the dock allows you to quickly switch between active apps and launch apps.",
        placement: "right"
    },
    {
        target: "desktop-apps",
        title: "Quick Tools",
        message: "Know more about this portfolio and share it with others.",
        placement: "right"
    },
    {
        target: "system-controls-btn",
        title: "System Controls",
        message: "Quick access to system-wide settings and the advanced control panel for Portfolio OS.",
        placement: "left"
    },
    {
        target: "wallpaper-action",
        title: "Personalization",
        message: "Not a fan of the current look? Click here to choose from a variety of curated high-quality wallpapers to make this workspace your own.",
        placement: "left"
    },
    {
        target: "theme-action",
        title: "Dynamic Themes",
        message: "Experience the portfolio in different vibes. Switch between themes for a completely different visual story.",
        placement: "left"
    },
    {
        target: "chat-action",
        title: "Chat Assistant",
        message: "The built-in chat agent is here to help you navigate to apps or ask anything.",
        placement: "left"
    },
    {
        target: "activities-btn",
        title: "Activities",
        message: "View all your open windows and switch between them.",
        placement: "right"
    },
    {
        target: "show-apps",
        title: "Show Other Apps",
        message: "This is where you can find all the other apps that are available in the OS.",
        placement: "top"
    }
];

export const ADMIN_TOUR_STEPS: SpotlightStep[] = [
    {
        target: "live-portfolio-btn",
        title: "Your Live Portfolio",
        message: "The ultimate goal! Click here at any time to see how your portfolio looks to the public and potential recruiters after making changes.",
        placement: "bottom"
    },
    {
        target: "copy-link-btn",
        title: "Quick Share",
        message: "One-click copy for your portfolio URL. Perfect for pasting into your LinkedIn bio or resume or anywhere else.",
        placement: "bottom"
    },
    {
        target: "account-btn",
        title: "Account Settings",
        message: "Manage your professional profile, branding, and credentials from this centralized hub.",
        placement: "left"
    },
    {
        target: "system-controls-btn",
        title: "System Controls",
        message: "Quick access to system-wide settings and the advanced control panel for your dashboard.",
        placement: "left"
    },
    {
        target: "desktop-dock",
        title: "Portfolio Management Apps",
        message: "Access your management apps from here and make changes to your portfolio.",
        placement: "right"
    },
    {
        target: "desktop-apps",
        title: "Quick Tools",
        message: "Direct access to powerful tools like Resume AI and more right from your desktop.",
        placement: "right"
    },
    {
        target: "activities-btn",
        title: "Activities",
        message: "View all your open windows and switch between them.",
        placement: "right"
    },
    {
        target: "show-apps",
        title: "Show Other Apps",
        message: "Find all the other apps that are available and make changes to your portfolio.",
        placement: "top"
    }
];

export const ADMIN_MOBILE_TOUR_STEPS: SpotlightStep[] = [
    {
        target: "live-portfolio-btn",
        title: "Your Live Portfolio",
        message: "The ultimate goal! Click here at any time to see how your portfolio looks to the public and potential recruiters after making changes.",
        placement: "bottom"
    },
    {
        target: "system-controls-btn",
        title: "System Controls",
        message: "Quick access to system-wide settings and the advanced control panel for your dashboard.",
        placement: "bottom"
    },
    {
        target: "desktop-apps",
        title: "Quick Tools",
        message: "Direct access to powerful tools like Resume AI and more right from your desktop.",
        placement: "bottom"
    },
    {
        target: "mobile-dock",
        title: "Mobile Dock",
        message: "This is your primary navigation and status area. It houses system-wide controls and accessibility features.",
        placement: "top"
    },
    {
        target: "mobile-activities-btn",
        title: "Activities",
        message: "View all your open recent apps and switch between them.",
        placement: "top"
    },
    {
        target: "account-btn",
        title: "Account Settings",
        message: "Manage your professional profile, branding, and credentials from this centralized hub.",
        placement: "top"
    },
    {
        target: "show-apps",
        title: "Menu",
        message: "This is where you can find all the apps that are available in the OS.",
        placement: "top"
    },
];

export const PUBLIC_MOBILE_TOUR_STEPS: SpotlightStep[] = [
    {
        target: "desktop-topbar",
        title: "OS TopBar",
        message: "This is your primary navigation and status area. It houses system-wide controls and accessibility features.",
        placement: "bottom"
    },
    {
        target: "system-controls-btn",
        title: "System Controls",
        message: "Quick access to system-wide settings and the advanced control panel for Portfolio OS.",
        placement: "bottom"
    },
    {
        target: "desktop-apps",
        title: "Quick Tools",
        message: "Know more about this portfolio and share it with others.",
        placement: "bottom"
    },
    {
        target: "wallpaper-action",
        title: "Personalization",
        message: "Not a fan of the current look? Click here to choose from a variety of curated high-quality wallpapers to make this workspace your own.",
        placement: "top"
    },
    {
        target: "theme-action",
        title: "Dynamic Themes",
        message: "Experience the portfolio in different vibes. Switch between themes for a completely different visual story.",
        placement: "top"
    },
    {
        target: "chat-action",
        title: "Chat Assistant",
        message: "The built-in chat agent is here to help you navigate to apps or ask anything.",
        placement: "top"
    },
    {
        target: "mobile-dock",
        title: "Mobile Dock",
        message: "This is your primary navigation and status area. It houses system-wide controls and accessibility features.",
        placement: "top"
    },
    {
        target: "mobile-activities-btn",
        title: "Activities",
        message: "View all your open recent apps and switch between them.",
        placement: "top"
    },
    {
        target: "show-apps",
        title: "Menu",
        message: "This is where you can find all the apps that are available in the OS.",
        placement: "top"
    }
];

export const ADMIN_EMPTY_EXPERIENCE_STEP: SpotlightStep = {
    target: "admin-add-experience-btn",
    title: "No Experience Added Yet",
    message: "Click here to add your first professional or academic experience. Start building your career timeline!",
    placement: "bottom"
};

export const ADMIN_EMPTY_PROJECTS_STEP: SpotlightStep = {
    target: "admin-add-project-btn",
    title: "No Projects Added Yet",
    message: "Click here to add your first project. Showcase your work and impress visitors today!",
    placement: "bottom"
};

export const ADMIN_EMPTY_SKILLS_STEP: SpotlightStep = {
    target: "admin-add-skill-btn",
    title: "No Skills Added Yet",
    message: "Click here to highlight your core competencies. This helps visitors quickly understand your expertise.",
    placement: "bottom"
};

export const ADMIN_EMPTY_CERTIFICATIONS_STEP: SpotlightStep = {
    target: "admin-add-certification-btn",
    title: "No Certifications Added Yet",
    message: "Click here to show off your hard-earned certifications and achievements.",
    placement: "bottom"
};