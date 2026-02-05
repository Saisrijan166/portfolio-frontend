// src/lib/osProfile.defaults.ts

import { Linkedin, Github, Mail } from "lucide-react";

export const OS_PROFILE_DEFAULTS = {
  identity: {
    name: "Saisrijan Reddy",
    osName: "SrijanOS",
    accountType: "Primary Account",
    avatar: "/icons/profile_icon.png",
  },

  role: {
    title: "Developer & System Owner",
    description:
      "Designs, engineers, and maintains this operating system",
    access: "Full system access",
  },

  presence: {
    location: "India · Remote",
    availability: "Open to collaboration",
  },

  contacts: [
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/",
      icon: Linkedin,
      href: "https://linkedin.com",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/",
      icon: Github,
      href: "https://github.com",
    },
    {
      id: "email",
      label: "Contact",
      value: "Email",
      icon: Mail,
      href: "mailto:hello@mail.com",
    },
  ],
};
