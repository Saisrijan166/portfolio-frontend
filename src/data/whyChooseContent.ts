export type WhyChooseContentKey = "login" | "register";

export type WhyChooseContent = {
  title: string;
  description: string;
  items: string[];
};

export const whyChooseContent: Record<WhyChooseContentKey, WhyChooseContent> = {
  login: {
    title: "Why Choose This Portfolio?",
    description:
      "This is not just another static résumé. Portfolio OS turns your profile into an immersive experience.",
    items: [
      "Showcase your technical depth and personality here in portfolio that recruiters and hiring managers instantly respect.",
      "Get a fully responsive, creative workspace that looks polished whether opened on a phone or during a hiring review.",
      "Manage everything through a powerful admin dashboard. Update projects, skills, and experience in real-time without code.",
      "Stay ahead with a living profile that combines your story, work, and direct contact points — all in one professional link.",
    ],
  },
  register: {
    title: "Why Choose This Portfolio?",
    description:
      "Build a portfolio that everyone actually remember. It takes minutes to set up.",
    items: [
      "Showcase your technical depth and personality here in portfolio that recruiters and hiring managers instantly respect.",
      "Get a fully responsive, creative workspace that looks polished whether opened on a phone or during a hiring review.",
      "Manage everything through a powerful admin dashboard. Update projects, skills, and experience in real-time without code.",
      "Stay ahead with a living profile that combines your story, work, and direct contact points — all in one professional link.",
    ],
  },
};
