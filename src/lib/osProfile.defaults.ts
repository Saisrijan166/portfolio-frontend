// src/lib/osProfile.defaults.ts

import { Linkedin, Github, Mail } from "lucide-react";
import { getOsName, isAdminUsername } from "@/lib/osName";
import { resolveAssetUrl } from "@/lib/publicUrls";
import { OS_USER_PROFILE_DEFAULTS } from "@/lib/osUserProfile.defaults";

export const OS_ADMIN_PROFILE_DEFAULTS = {
  get identity() {
    return {
      name: "",
      osName: getOsName(),
      accountType: "Primary Account",
      avatar: resolveAssetUrl("/icons/profile_icon.png"),
    };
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

export function getOsProfileDefaults(username?: string | null) {
  return isAdminUsername(username)
    ? OS_ADMIN_PROFILE_DEFAULTS
    : {
        ...OS_USER_PROFILE_DEFAULTS,
        identity: {
          ...OS_USER_PROFILE_DEFAULTS.identity,
          osName: getOsName(username),
        },
      };
}

export const OS_PROFILE_DEFAULTS = getOsProfileDefaults();
