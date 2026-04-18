"use client";

import type { AdminPromptInsights, AdminPromptSuggestion } from "@/lib/portfolioModal";

export type PromptFeatureCard = {
  title: string;
  description: string;
  accent: "sky" | "amber" | "emerald";
};

export type PromptSection = {
  title: string;
  items: string[];
};

export type PublicPromptContent = {
  badge: string;
  triggerLabels: {
    app: string;
    time: string;
  };
  title: string;
  description: string;
  howToCreate: {
    title: string;
    description: string;
    steps: string[];
  };
  purpose: PromptSection;
  whereToUse: {
    title: string;
    cards: PromptFeatureCard[];
  };
  whyUse: PromptSection;
  aiFeatures: {
    title: string;
    items: string[];
  };
  bridge: {
    title: string;
    description: string;
  };
  embed: {
    title: string;
    description: string;
  };
  howItWorksPublic: {
    title: string;
    description: string;
  };
  ctas: {
    primary: string;
    secondary: string;
    dismiss: string;
  };
};

export type AdminPromptContent = {
  badge: string;
  triggerLabels: {
    app: string;
    time: string;
  };
  title: string;
  description: string;
  purpose: PromptSection;
  howItWorks: {
    title: string;
    description: string;
  };
  aiFeatures: {
    title: string;
    items: string[];
  };
  whereToUse: {
    title: string;
    description1: string;
    description2: string;
  };
  recommendationTitle: string;
  focusCard: {
    label: string;
    description: string;
  };
  suggestions: AdminPromptSuggestion[];
  ctas: {
    primary: string;
    secondary: string;
    dismiss: string;
  };
};

const publicPromptContent: PublicPromptContent = {
  badge: "Portfolio Platform",
  triggerLabels: {
    app: "Please take a look at this quick message - will only take a few seconds of your time",
    time: "Please take a look at this quick message - will only take a few seconds of your time",
  },
  title: "Your next interview starts here — not on a résumé.",
  description:
    "Recruiters spend 6 seconds on a résumé. This portfolio gives them an immersive, interactive experience they'll actually remember — and it takes minutes to set up, not days.",
  howToCreate: {
    title: "How to create your portfolio - it's simple",
    description: "You can create your portfolio in minutes by following these simple steps:",
    steps: [
      "Click below link",
      "Sign up and create your account ( end to end secured )",
      "Complete your Dashboard",
      "Done! Now you have your own portfolio",
      "Share it with the world",
    ],
  },

  purpose: {
    title: "What makes this portfolio different ?",
    items: [
      "An interactive desktop-style experience that feels like an app, not a static page — visitors explore, they don't just scroll.",
      "Built-in admin dashboard so you can update projects, experience, and profile in real-time without touching any code.",
      "Fully responsive across devices — looks polished whether someone opens it on a phone during a commute or a laptop during a hiring review.",
    ],
  },
  whereToUse: {
    title: "Where this wins for you ?",
    cards: [
      {
        title: "Developer portfolio",
        description:
          "Show technical depth, live projects, and real skills in a workspace recruiters instantly respect. Stand out from hundreds of generic portfolios.",
        accent: "sky",
      },
      {
        title: "Designer showcase",
        description:
          "Present your creative work in a curated, brand-aware visual experience. Let your design speak through the portfolio itself.",
        accent: "amber",
      },
      {
        title: "Resume alternative",
        description:
          "Replace flat PDFs with a living profile that combines your story, proof of work, and direct contact points — all in one link.",
        accent: "emerald",
      },
    ],
  },
  whyUse: {
    title: "Why people keep coming back ?",
    items: [
      "Share one link on LinkedIn, github,resume, personal website, emails, job applications, hiring platforms and much more — works everywhere, always up to date.",
      "Update anytime through the dashboard. No rebuilds, no redeployments, no developer needed.",
      "Grows with your career — add new projects, experiences, skills as you evolve professionally.",
    ],
  },
  aiFeatures: {
    title: "AI features built for your speed",
    items: [
      "Resume AI: Create account and transform your PDF/DOCX resume into a complete, structured portfolio in a single click — no more manual data entry.",
      "Summarize AI: Automatically generates professional, impact-driven summaries for your portfolio sections.",
    ],
  },
  bridge: {
    title: "How it helps you get hired ?",
    description:
      "Hiring managers see dozens of the same résumés daily. An interactive portfolio breaks the pattern — it shows initiative, technical taste, and personality. Companies regularly shortlist candidates who present their work this way because it proves you care about quality.",
  },
  embed: {
    title: "Portfolio built for the long run",
    description:
      "This isn't a one-time project. Your portfolio stays fully editable — add it to your personal website, embed the link in email signatures, or share it during interviews. As your career grows, your portfolio evolves with you. No code changes, no redeployments, no starting over. Just edit/update in dashboard and use it anywhere.",
  },
  howItWorksPublic: {
    title: "What does Dashboard do ?",
    description:
      "Every change you make in dashboard instantly reflects on your public portfolio. Adding, updating or removing projects, skills, experience, your bio, etc etc — visitors see the latest version automatically. No manual deployments, no code changes. Just edit here and it's live.",
  },
  ctas: {
    primary: "Create your portfolio",
    secondary: "Get started",
    dismiss: "Continue exploring",
  },
};

function getAdminPurposeSection(): PromptSection {
  return {
    title: "Why finishing this dashboard matters ?",
    items: [
      "Incomplete portfolios signal uncertainty. A complete one tells recruiters and clients you're serious, organized, and ready.",
      "Every section you fill in directly improves what visitors see — your profile, projects, experience, and widgets all power the public page.",
      "A polished portfolio converts casual visitors into real opportunities — job offers, freelance leads, collaborations.",
    ],
  };
}

function getAdminHowItWorks() {
  return {
    title: "What does this dashboard do ?",
    description:
      "Every change you make here instantly reflects on your public portfolio. Adding, updating or removing projects, skills, experience, your bio, etc etc — visitors see the latest version automatically. No manual deployments, no code changes. Just edit here and it's live.",
  };
}

function getWhereToUse() {
  return {
    title: "Where to use this Portfolio ?",
    description1:
      "You can use this portfolio as a standalone website, embed it in your personal website, share it during interviews.",
    description2:
      "MOST IMPORTANT & RECOMMENDED: add it to your resume, add it while applying for a job, add it to your social media profiles, linkedin, github, hiring platforms and much more.",
  };
}

export function getPublicPromptContent() {
  return publicPromptContent;
}

export function getAdminPromptContent(insights: AdminPromptInsights): AdminPromptContent {
  return {
    badge: "Dashboard Platform",
    triggerLabels: {
      app: "Based on your current progress - Read this quick message ( important ) - will only take a few seconds of your time",
      time: "Please do read this quick message ( important ) - will only take a few seconds of your time",
    },
    title: insights.headline,
    description: insights.description,
    purpose: getAdminPurposeSection(),
    aiFeatures: {
      title: "AI features to help you build faster",
      items: [
        "Resume AI: Upload your resume and let AI automatically fill your entire portfolio with projects, skills, and experience.",
        "Summarize AI: Use AI to craft compelling overviews and descriptions for your portfolio sections, saving you hours of writing.",
      ],
    },
    howItWorks: getAdminHowItWorks(),
    whereToUse: getWhereToUse(),
    recommendationTitle: "What to do next",
    focusCard: {
      label: "Only Desktop progress",
      description:
        "Each completed section multiplies the impact of your public portfolio. Visitors trust complete profiles and take action faster so keep it going and update your portfolio regularly.",
    },
    suggestions: insights.suggestions,
    ctas: {
      primary: insights.primaryCtaLabel,
      secondary: "Preview your portfolio",
      dismiss: "Maybe later",
    },
  };
}
