"use client";

import { executeChatAction, type ChatActionExecutor } from "@/features/chatSupport/chatActions";
import { buildChatContext } from "@/features/chatSupport/chatContext";
import { parseChatMessage } from "@/features/chatSupport/chatParser";
import {
  buildUnknownReply,
  buildWelcomeReply,
  createLinkAction,
  createNavigateAction,
  createPromptAction,
  type ChatParsedIntent,
  type ChatReply,
  type ChatSupportContext,
} from "@/features/chatSupport/chatResponses";

function buildEntityOverview(
  entity: string,
  context: ChatSupportContext
): ChatReply | null {
  const section = context.knowledge.sections[entity];
  if (!section) {
    return null;
  }

  if (context.userType === "public") {
    return {
      message: `${section.title}: ${section.visitorSummary}`,
      bullets: section.visitorHints,
      suggestions: context.suggestions,
    };
  }

  return {
    message: `${section.title}: ${section.adminSummary ?? section.visitorSummary}`,
    bullets: section.adminHints ?? section.visitorHints,
    suggestions: context.suggestions,
  };
}

function buildPublicReply(
  parsed: ChatParsedIntent,
  context: ChatSupportContext
): ChatReply {
  const { knowledge } = context;
  const overview = buildEntityOverview(parsed.entity, context);

  switch (parsed.entity) {
    case "portfolio":
      return {
        message: "This portfolio is designed as an OS-style interactive experience rather than a simple static page which brings the real time updates of the content through the backend.",
        bullets: [
          "This portfolio has dashboard portfolio to manage, edit, update, delete the content and settings of this portfolio in real time.",
          "This Portfolio can be used for multiple purposes and is built for long term use, instant updates and changes can be done through the dashboard to keep it updated regularly.",
          "It is meant to feel like a guided product experience for visitors, recruiters, collaborators, and curious explorers.",
          "You can also create your own portfolio from below and see benefits, how-it-works, explanation there.",
        ],
        actions: [
          createPromptAction("How This Portfolio Works", "portfolio_prompt"),
          createPromptAction("Why Create This Portfolio", "portfolio_prompt"),
          createPromptAction("Create Your Own Portfolio", "portfolio_prompt"),
          createLinkAction("Get Started", "/register"),
        ],
        suggestions: ["Create Your Own Portfolio", "Why Create This Portfolio", "How This Portfolio Works"],
      };
    case "about":
    case "profile":
      return {
        message: `${knowledge.profileName} is a ${knowledge.roleTitle}.`,
        bullets: [
          knowledge.bio,
          `Based in ${knowledge.location} and currently ${knowledge.availability.toLowerCase()}.`,
          `Core themes in the portfolio include ${knowledge.principles.slice(0, 3).join(", ")}.`,
        ],
        actions: [
          createNavigateAction("Open About", "about"),
          createNavigateAction("View Experience", "experience"),
        ],
        suggestions: context.suggestions,
      };
    case "projects": {
      const action = createNavigateAction("Open Projects", "projects");
      return {
        message: `There are ${knowledge.projectCount} project entries highlighted in this portfolio.`,
        bullets: [
          `Featured work includes ${knowledge.projectNames.slice(0, 3).join(", ")}.`,
          "Open the Projects window to browse build details, research entries, and supporting media.",
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["Skills", "Contact Me", "Tell Me About You"],
      };
    }
    case "skills": {
      const action = createNavigateAction("Open Skills", "skills");
      return {
        message: `${knowledge.profileName}'s skills are grouped across ${knowledge.skillDomains.length} main domains.`,
        bullets: [
          `Domains include ${knowledge.skillDomains.join(", ")}.`,
          `Highlighted skills include ${knowledge.highlightedSkills.slice(0, 6).join(", ")}.`,
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["View Projects", "Experience", "Contact Me"],
      };
    }
    case "experience": {
      const action = createNavigateAction("Open Experience", "experience");
      return {
        message:
          knowledge.experienceCount > 0
            ? `This portfolio currently exposes ${knowledge.experienceCount} experience entries in the loaded session.`
            : "The experience section is available from the portfolio navigation.",
        bullets: [
          "Open the Experience window to explore professional timeline details and role progression.",
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["View Projects", "Skills", "Contact Me"],
      };
    }
    case "contact": {
      const actions = [createNavigateAction("Open Contact", "contact")];
      if (knowledge.contactEmail) {
        actions.push(
          createLinkAction("Email Directly", `mailto:${knowledge.contactEmail}`)
        );
      }

      return {
        message: "The best contact path is through the Contact module.",
        bullets: [
          knowledge.contactEmail
            ? `Primary email: ${knowledge.contactEmail}.`
            : "Primary email is not available in loaded client state yet, so open Contact for the latest portfolio-specific contact details.",
          `All available contact channels include ${knowledge.contactLinks
            .slice(0, 3)
            .map((link) => link.label)
            .join(", ") || "the links configured for this portfolio"}.`,
        ],
        actions,
        autoAction: parsed.intent === "navigation" ? actions[0] : null,
        suggestions: ["Preview Resume", "See Technical Skills", "Open Linked Contact"],
      };
    }
    case "resume": {
      const action = createNavigateAction("Open Resume", "resume");
      return {
        message:
          "The resume module is available in public mode, so visitors can preview it directly here.",
        bullets: [
          "Public chat keeps you in visitor-facing portfolio flows, not editing or dashboard management.",
          "Open Resume to view the current portfolio resume experience.",
          "Use Contact afterward if you want to request an updated copy or follow up directly.",
        ],
        actions: [action, createNavigateAction("Open Contact", "contact")],
        autoAction:
          parsed.intent === "navigation" || parsed.intent === "download"
            ? action
            : null,
        suggestions: ["View Experience Timeline", "Contact About Resume", "Explore Projects"],
      };
    }
    case "appearance": {
      const action = createNavigateAction("Open Appearance", "appearance");
      return {
        message:
          "Appearance is part of the public portfolio experience too.",
        bullets: [
          "Visitors can explore visual controls like theme and wallpaper behavior without changing the owner’s saved portfolio content.",
          "This is an experience-layer feature, while admin mode focuses on saved management and configuration decisions.",
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["Try Another Wallpaper", "Open Help Guide", "Open Activities"],
      };
    }
    case "activities":
      return {
        message:
          "Activities (top-right button) is a task-view style window that shows all the current open apps.",
        bullets: [
          "It helps you inspect or switch between currently open apps while exploring the portfolio.",
        ],
        suggestions: ["Open Show Apps", "Explore Projects", "Open Help"],
      };
    case "show_apps": {
      const action = createNavigateAction("Open Show Apps", "show_apps");
      return {
        message:
          "Show Apps reveals more sections and apps beyond the main side dock and top bar.",
        bullets: [
          "It is useful when you want to discover the wider portfolio app catalog in one place.",
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["Open Activities", "Browse More Sections", "Open Resume"],
      };
    }
    case "help": {
      const action = createNavigateAction("Open Help", "help");
      return {
        message:
          "Help is available in public mode and explains how to use the portfolio environment.",
        bullets: [
          "Use it when you want guidance on navigation, desktop behavior, features, or portfolio usage patterns.",
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["How This Portfolio Works", "Open Appearance", "Open Activities"],
      };
    }
    case "feedback": {
      const action = createNavigateAction("Open Feedback", "feedback");
      return {
        message:
          "Feedback is a public-side feature, so visitors can rate the experience or leave suggestions.",
        bullets: [
          "It can be used for appreciation, ideas, bug reports, or general feedback about the portfolio and platform.",
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["Open Contact", "Open Help", "Explore Projects"],
      };
    }
    case "document_viewer":
      return {
        message:
          "Document Viewer is a supporting portfolio utility for opening PDFs and other document-style content inside the experience.",
        bullets: [
          "You will usually reach it from another app, such as Resume or a project document action.",
        ],
        suggestions: ["Open Resume", "Explore Projects", "How This Portfolio Works"],
      };
    case "settings":
    case "widgets":
    case "resume_ai":
    case "analytics":
      return {
        message:
          overview?.message ??
          "That is either an internal control or not available in the visitor-facing portfolio mode.",
        bullets: [
          "In public mode I focus on visitor exploration, not admin editing or dashboard management.",
          "Ask about projects, skills, experience, contact paths, or the developer profile and I’ll keep the response visitor-oriented.",
        ],
        suggestions: ["Explore Featured Projects", "See Technical Skills", "How This Portfolio Works"],
      };
    case "certifications":
      return {
        message:
          knowledge.certificationCount > 0
            ? `${knowledge.profileName} has earned ${knowledge.certificationCount} verified certifications and achievements.`
            : "Certifications and achievements are grouped in their own section of the portfolio.",
        bullets: [
          "Open the Certifications window to see full details, issuers, and verified reference links.",
        ],
        actions: [createNavigateAction("Open Certifications", "certifications")],
        suggestions: ["Review Related Skills", "Open Experience", "Open Contact"],
      };
    default:
      if (overview && parsed.intent !== "greeting") {
        return overview;
      }
      if (parsed.intent === "greeting") {
        return buildWelcomeReply(context);
      }
      return buildUnknownReply(context);
  }
}

function buildAdminReply(
  parsed: ChatParsedIntent,
  context: ChatSupportContext
): ChatReply {
  const overview = buildEntityOverview(parsed.entity, context);

  switch (parsed.entity) {
    case "portfolio":
      return {
        message:
          "Your dashboard drives the public portfolio experience, so each content module shapes what visitors can discover.",
        bullets: [
          "Profile and About define the identity and summary layer.",
          "Projects, Skills, Experience, Resume, Certifications, and Contact form the main content experience.",
          "Appearance, Help, Feedback, Activities, and supporting system tools shape how the portfolio feels and operates.",
        ],
        actions: [
          createNavigateAction("Open Profile", "profile"),
          createNavigateAction("Open Projects Manager", "projects"),
          createNavigateAction("Open Settings", "settings"),
        ],
        suggestions: ["Review Public Journey", "Tune Dashboard Appearance", "Audit Contact Links"],
      };
    case "profile": {
      const action = createNavigateAction("Open Profile", "profile");
      return {
        message: "Use the Profile dashboard to update OS-facing identity, role metadata, presence, and profile contact fallbacks.",
        bullets: [
          "Open Profile.",
          "Edit identity, role, and presence fields.",
          "Save there first if your top-level profile details look outdated.",
        ],
        actions: [action],
        autoAction:
          parsed.intent === "navigation" || parsed.intent === "action"
            ? action
            : null,
        suggestions: ["Audit Contact Links", "Review Public Identity", "Upload Resume"],
      };
    }
    case "about": {
      const action = createNavigateAction("Open About Editor", "about");
      return {
        message: "The About dashboard is where you maintain your bio, long-form about paragraphs, principles, and presentation-focused summary fields.",
        bullets: [
          "Update short bio, location, experience years, and availability there.",
          "Use it when visitors ask broad “tell me about you” style questions.",
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["Refresh Public Summary", "Edit Projects", "Upload Resume"],
      };
    }
    case "projects": {
      const action = createNavigateAction("Open Projects Manager", "projects");
      return {
        message: "Add and maintain projects from the Projects dashboard.",
        bullets: [
          "Use it to create new projects, edit existing entries, and manage research versus regular work.",
          "Keep project name, overview, tech stack, links, and screenshots filled for the best public assistant responses.",
        ],
        actions: [action],
        autoAction:
          parsed.intent === "navigation" || parsed.intent === "action"
            ? action
            : null,
        suggestions: ["Fix Project Visibility", "Update Profile", "Improve Public Showcase"],
      };
    }
    case "resume": {
      const action = createNavigateAction("Open Resume Dashboard", "resume");
      return {
        message: "Resume management lives in the Resume dashboard.",
        bullets: [
          "Add or replace the resume URL there.",
          "Preview the file before saving so visitors get a clean document experience.",
        ],
        actions: [
          action,
          createNavigateAction("Open Resume AI", "resume_ai"),
        ],
        autoAction:
          parsed.intent === "navigation" || parsed.intent === "action"
            ? action
            : null,
        suggestions: ["Preview Public Resume", "Open Resume AI", "Audit Contact Links"],
      };
    }
    case "resume_ai": {
      const action = createNavigateAction("Open Resume AI", "resume_ai");
      return {
        message: "Resume AI helps you parse a resume and distribute extracted data into portfolio sections.",
        bullets: [
          "Use it when you want to extract projects, skills, experience, or certifications from a source resume.",
          "Review extracted data before applying bulk changes.",
        ],
        actions: [action],
        autoAction: parsed.intent === "navigation" ? action : null,
        suggestions: ["Bulk Fill Portfolio", "Review Extracted Data", "Update Profile"],
      };
    }
    case "contact": {
      const action = createNavigateAction("Open Contact Editor", "contact");
      return {
        message: "Contact details are managed in the Contact dashboard.",
        bullets: [
          "Update primary email, professional links, and social links there.",
          "If GitHub is not showing publicly, confirm the GitHub link exists and uses a valid URL.",
        ],
        actions: [action],
        autoAction:
          parsed.intent === "navigation" || parsed.intent === "action"
            ? action
            : null,
        suggestions: ["Fix GitHub", "Refresh Public Contact", "Open Settings"],
      };
    }
    case "github":
      return {
        message: "If your GitHub is not showing, the usual fix is in your profile or contact metadata rather than the shell layout.",
        bullets: [
          "Open Contact and verify a GitHub link exists in professional or social links.",
          "Open Profile if you are relying on profile-level contact fallbacks instead of the global contact module.",
          "Use a full URL like `https://github.com/your-handle` and save the module after editing.",
        ],
        actions: [
          createNavigateAction("Open Contact Editor", "contact"),
          createNavigateAction("Open Profile", "profile"),
        ],
        suggestions: ["Audit Link Quality", "Refresh Public Contact", "Open Settings"],
      };
    case "skills":
      {
        const action = createNavigateAction("Open Skills Manager", "skills");
        return {
          message: "Skills are managed in the Skills dashboard.",
          bullets: [
            "Add technical skills by domain and meta skills with descriptions.",
            "Keeping those entries current improves how the assistant summarizes your expertise.",
          ],
          actions: [action],
          autoAction: parsed.intent === "navigation" ? action : null,
          suggestions: ["Refine Skill Domains", "Upload Resume", "Update Profile"],
        };
      }
    case "activities":
      return {
        message:
          "Activities helps you inspect and manage the current working session across multiple running apps.",
        bullets: [
          "It is useful when you are editing several dashboard modules and want a fast running-app overview.",
        ],
        suggestions: ["Open Show Apps", "Open Help", "Review Projects Manager"],
      };
    case "show_apps":
      return {
        message:
          "Show Apps provides a broader launcher for the app catalog beyond the dock.",
        actions: [createNavigateAction("Open Show Apps", "show_apps")],
        suggestions: ["Open Activities", "Open Settings", "Tune Appearance"],
      };
    case "help":
      return {
        message:
          "Help is available in admin mode too and can guide you through system behavior and UI flows.",
        actions: [createNavigateAction("Open Help", "help")],
        suggestions: ["Open Settings", "Review Appearance", "Inspect Activities"],
      };
    case "feedback":
      return {
        message:
          "Feedback in admin mode helps you review visitor input and send platform-side feedback.",
        actions: [createNavigateAction("Open Feedback", "feedback")],
        suggestions: ["Review Visitor Sentiment", "Check Public Journey", "Open Help"],
      };
    case "document_viewer":
      return {
        message:
          "Document Viewer supports previewing PDFs and other document content during portfolio management.",
        suggestions: ["Preview Resume", "Review Project Documents", "Open Resume AI"],
      };
    case "experience":
      return {
        message: "Use the Experience dashboard to maintain your timeline, responsibilities, achievements, and associated skills.",
        actions: [createNavigateAction("Open Experience Manager", "experience")],
        suggestions: ["Refine Career Timeline", "Update Profile", "Upload Resume"],
      };
    case "settings":
    case "appearance":
    case "widgets":
      return {
        message:
          parsed.entity === "widgets"
            ? "Widget layout is managed in the Widgets dashboard."
            : "System preferences live in Settings, while visual changes are handled through Appearance and related UI controls.",
        actions: [
          createNavigateAction(
            parsed.entity === "widgets" ? "Open Widgets Manager" : "Open Settings",
            parsed.entity === "widgets" ? "widgets" : "settings"
          ),
          ...(parsed.entity === "appearance"
            ? [createNavigateAction("Open Appearance", "appearance")]
            : []),
        ],
        suggestions: ["Update Profile", "Edit Projects", "Upload Resume"],
      };
    case "analytics":
      return {
        message:
          "A dedicated analytics module does not appear to be available in this frontend right now.",
        bullets: [
          "I can still help you navigate the current dashboard apps and troubleshoot portfolio content modules.",
        ],
        suggestions: ["Edit Projects", "Open Settings", "Upload Resume"],
      };
    case "certifications":
      return {
        message: "Add and manage your certifications and achievements from the Certifications dashboard.",
        bullets: [
          "Use it to showcase verified learning, awards, and milestones.",
          "Fill in issuer, title, date, and optionally an image or reference link.",
        ],
        actions: [createNavigateAction("Open Certifications Manager", "certifications")],
        suggestions: ["Audit Professional History", "Update Profile", "Open Resume AI"],
      };
    default:
      if (overview && parsed.intent !== "greeting") {
        return overview;
      }
      if (parsed.intent === "greeting") {
        return buildWelcomeReply(context);
      }
      return buildUnknownReply(context);
  }
}

export async function generateChatReply(
  message: string,
  executor?: ChatActionExecutor
): Promise<{ context: ChatSupportContext; reply: ChatReply }> {
  const context = buildChatContext();
  const parsed = parseChatMessage(message);
  const reply =
    context.userType === "admin"
      ? buildAdminReply(parsed, context)
      : buildPublicReply(parsed, context);

  if (reply.autoAction && executor) {
    const result = executeChatAction(reply.autoAction, context, executor);
    if (!result.ok && result.feedback) {
      return {
        context,
        reply: {
          ...reply,
          bullets: [
            ...(reply.bullets ?? []),
            result.feedback.message,
          ],
          autoAction: null,
        },
      };
    }
  }

  return { context, reply };
}
