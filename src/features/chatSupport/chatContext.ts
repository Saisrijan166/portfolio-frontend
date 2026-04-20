"use client";

import { aboutContent } from "@/data/portfolioContent/aboutContent";
import { experienceContent } from "@/data/portfolioContent/experienceContent";
import { projectsContent } from "@/data/portfolioContent/projectsContent";
import { resumeContent } from "@/data/portfolioContent/resumeContent";
import { skillsContent } from "@/data/portfolioContent/skillsContent";
import { adminAppRegistry, publicAppRegistry } from "@/lib/appRegistry";
import { buildOsProfile } from "@/lib/osProfileAdapter";
import { getUsername } from "@/lib/username";
import { usePortfolioBootstrapStore } from "@/store/usePortfolioBootstrapStore";
import { useProfileStore } from "@/store/useProfileStore";
import type { ChatKnowledgeSummary, ChatSupportContext, ChatUserType } from "@/features/chatSupport/chatResponses";

function resolveUserType(): ChatUserType {
  const bootstrap = usePortfolioBootstrapStore.getState();
  const route =
    typeof window !== "undefined" ? window.location.pathname : "";

  const isDashboardRoute = route === "/dashboard" || route.startsWith("/dashboard/");

  if (bootstrap.mode === "admin" || isDashboardRoute) {
    return "admin";
  }

  return "public";
}

export function buildChatContext(): ChatSupportContext {
  const bootstrap = usePortfolioBootstrapStore.getState();
  const profileStore = useProfileStore.getState();
  const username = bootstrap.username || getUsername();
  const userType = resolveUserType();
  const route =
    typeof window !== "undefined" ? window.location.pathname : "";

  const activeProfile = profileStore.hydrated
    ? profileStore.profile
    : buildOsProfile(
      bootstrap.data?.profile
        ? {
          name: bootstrap.data.profile.name,
          roleTitle: bootstrap.data.profile.roleTitle ?? null,
          location: null,
          availability: null,
        }
        : undefined,
      username
    );
  const hasHydratedProfile = profileStore.hydrated;

  const aboutName =
    bootstrap.data?.about?.name ||
    bootstrap.data?.profile?.name ||
    activeProfile.identity.name ||
    aboutContent.profile.name;

  const roleTitle =
    bootstrap.data?.about?.roleTitle ||
    bootstrap.data?.profile?.roleTitle ||
    activeProfile.role.title ||
    aboutContent.profile.role;

  const profileName = aboutName || "this developer";
  const location = activeProfile.presence.location || aboutContent.info[0]?.value || "Location available in profile";
  const availability =
    activeProfile.presence.availability || aboutContent.info[2]?.value || "Availability shared in profile";

  const contactLinks = hasHydratedProfile
    ? activeProfile.contacts.map((link) => ({
      label: link.label,
      url: link.href,
    }))
    : [];

  const contactEmail = hasHydratedProfile
    ? activeProfile.contacts.find((link) => link.href.startsWith("mailto:"))?.value || null
    : null;

  const suggestions =
    userType === "admin"
      ? ["Refine Profile Identity", "Contact", "Open Resume AI", "Review Visitor Feedback", "Change or Set Appearance"]
      : ["Explore Featured Projects", "Resume Preview", "Technical Skills", "How This Portfolio Works", "Feedback", "Open Activities", `Tell me about ${profileName}`];

  const registry = userType === "admin" ? adminAppRegistry : publicAppRegistry;
  const sections: ChatKnowledgeSummary["sections"] = {
    portfolio: {
      title: "Portfolio OS",
      availability: "both",
      visitorSummary:
        "This portfolio behaves like an interactive desktop product so visitors can explore sections as apps instead of scrolling through a single static page.",
      adminSummary:
        "The dashboard manages the content and experience layers that power the public portfolio OS.",
      visitorHints: ["How does this portfolio work?", "What can I explore here?", "Why is it like a desktop?"],
      adminHints: ["How does dashboard affect public portfolio?", "Which modules power the visitor experience?", "How should I structure the portfolio?"],
    },
    about: {
      title: "About",
      availability: "both",
      visitorSummary:
        "Learn who the developer is, what they focus on, and the principles behind the portfolio.",
      adminSummary:
        "Manage short bio, about paragraphs, principles, location, experience years, and availability.",
      visitorHints: ["Tell me about the developer", "Open about", "What kind of work does this person do?"],
      adminHints: ["Update about section", "Edit bio", "Change principles"],
    },
    profile: {
      title: "Profile",
      availability: "admin",
      visitorSummary:
        "Profile identity and presence details power the public-facing summary across the portfolio.",
      adminSummary:
        "Manage OS identity, role metadata, presence, and profile-level fallback contact details.",
      adminHints: ["Update profile", "Change role title", "Fix profile details"],
    },
    projects: {
      title: "Projects",
      availability: "both",
      visitorSummary:
        "Explore featured builds, research work, tech stacks, screenshots, and supporting links.",
      adminSummary:
        "Create, edit, and organize projects with names, overview, tech stack, status, media, and links.",
      visitorHints: ["Show projects", "What work has been built?", "Open project section"],
      adminHints: ["Add new project", "Edit project", "Fix project links"],
    },
    skills: {
      title: "Skills",
      availability: "both",
      visitorSummary:
        "See technical domains, highlighted skills, and broader system-thinking strengths.",
      adminSummary:
        "Manage technical skills by domain and meta-skills with descriptions.",
      visitorHints: ["What skills are there?", "Tech stack", "Open skills"],
      adminHints: ["Add skill", "Edit skills", "Update meta skills"],
    },
    experience: {
      title: "Experience",
      availability: "both",
      visitorSummary:
        "Review the professional timeline, responsibilities, achievements, and background.",
      adminSummary:
        "Maintain experience entries, responsibilities, skills, achievements, and timeline information.",
      visitorHints: ["Show experience", "Career history", "Work timeline"],
      adminHints: ["Add experience", "Edit timeline", "Update responsibilities"],
    },
    contact: {
      title: "Contact",
      availability: "both",
      visitorSummary:
        "Use this section to email, connect socially, or reach out for collaboration and opportunities.",
      adminSummary:
        "Maintain primary email, professional links, and social links shown to visitors.",
      visitorHints: ["How to contact?", "Email", "Reach out"],
      adminHints: ["Fix GitHub link", "Update contact info", "Change email"],
    },
    resume: {
      title: "Resume",
      availability: "both",
      visitorSummary:
        "Visitors can preview the resume directly when it is available for this portfolio.",
      adminSummary:
        "Manage the resume URL and preview it before saving for public use.",
      visitorHints: ["Download resume", "CV", "Resume available?"],
      adminHints: ["Upload resume", "Update resume url", "Preview resume"],
    },
    certifications: {
      title: "Certifications",
      availability: "both",
      visitorSummary:
        "Browse certifications and achievements associated with the portfolio.",
      adminSummary:
        "Manage certification and achievement entries with issuer, date, image, and links.",
    },
    settings: {
      title: "Settings",
      availability: "both",
      visitorSummary:
        "Settings and system controls shape the OS experience around the portfolio environment.",
      adminSummary:
        "Use settings for appearance, help, widgets, input behavior, and system preferences.",
    },
    appearance: {
      title: "Appearance",
      availability: "both",
      visitorSummary:
        "Appearance controls let visitors temporarily explore the visual side of the portfolio through theme and wallpaper related UI.",
      adminSummary:
        "Control theme, wallpapers, and general appearance presentation.",
    },
    activities: {
      title: "Activities",
      availability: "both",
      visitorSummary:
        "Activities works like a task-view style surface for switching across open apps in the portfolio desktop.",
      adminSummary:
        "Activities helps you inspect and manage the current dashboard session across multiple running apps.",
    },
    show_apps: {
      title: "Show Apps",
      availability: "both",
      visitorSummary:
        "Show Apps reveals more portfolio apps beyond the main dock.",
      adminSummary:
        "Show Apps gives quick access to the wider app catalog while managing the portfolio.",
    },
    document_viewer: {
      title: "Document Viewer",
      availability: "both",
      visitorSummary:
        "Document Viewer is used when a PDF or other document needs to open inside the portfolio experience.",
      adminSummary:
        "Document Viewer supports previewing documents like resumes before or after updates.",
    },
    widgets: {
      title: "Widgets",
      availability: "admin",
      visitorSummary:
        "Widgets surface desktop information around the portfolio shell.",
      adminSummary:
        "Choose and arrange desktop widgets exposed on the OS surface.",
    },
    feedback: {
      title: "Feedback",
      availability: "both",
      visitorSummary:
        "Send feedback about the portfolio experience or leave a message.",
      adminSummary:
        "Review incoming feedback and manage platform feedback states.",
    },
    resume_ai: {
      title: "Resume AI",
      availability: "admin",
      visitorSummary:
        "Resume AI is an internal dashboard capability, not a visitor-facing portfolio section.",
      adminSummary:
        "Parse a resume and apply extracted information into portfolio sections after review.",
    },
    help: {
      title: "Help",
      availability: "both",
      visitorSummary:
        "Get guidance for navigating the OS-style portfolio environment and its apps.",
      adminSummary:
        "Use help content to understand available system behaviors and interface flows.",
    },
  };

  return {
    userType,
    username,
    route,
    modeLabel: userType === "admin" ? "Dashboard Assistant" : "Portfolio Guide",
    apps: Object.values(registry).map((app) => ({
      id: app.id,
      title: app.title,
    })),
    suggestions,
    knowledge: {
      profileName,
      roleTitle,
      location,
      availability,
      bio: aboutContent.profile.bio,
      aboutParagraphs: aboutContent.about,
      principles: aboutContent.principles.map((item) => item.title),
      projectCount:
        bootstrap.data?.projectCount ??
        projectsContent.projects.length + projectsContent.research.length,
      projectNames: [
        ...projectsContent.projects.map((item) => item.name),
        ...projectsContent.research.map((item) => item.name),
      ],
      skillDomains: skillsContent.coreSkillDomains.map((item) => item.domain),
      highlightedSkills: skillsContent.coreSkillDomains.flatMap((item) =>
        item.skills.slice(0, 2).map((skill) => skill.name)
      ),
      experienceCount:
        bootstrap.data?.experienceCount ??
        experienceContent.experiences.length,
      certificationCount:
        bootstrap.data?.certificationCount ?? 0,
      contactEmail,
      contactLinks,
      resumeLabel:
        userType === "admin" ? "Resume dashboard" : "Resume preview",
      resumeAvailable: !!resumeContent.resume.resumeUrl || bootstrap.mode === "admin",
      sections,
    },
  };
}
