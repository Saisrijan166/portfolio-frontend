import { User, Globe, Mail } from "lucide-react";
import { getOsName } from "@/lib/osName";
import { resolveAssetUrl } from "@/lib/publicUrls";

export const OS_USER_PROFILE_DEFAULTS = {
  get identity() {
    return {
      name: "",
      osName: getOsName(),
      accountType: "User Account",
      avatar: resolveAssetUrl("/icons/user_avatar.png"),
    };
  },

  role: {
    title: "System User",
    description:
      "Uses the platform to explore, create, and manage personal content",
    access: "Standard access",
  },

  presence: {
    location: "India",
    availability: "Active",
  },

  contacts: [
    {
      id: "website",
      label: "Website",
      value: "yourwebsite.com",
      icon: Globe,
      href: "https://yourwebsite.com",
    },
    {
      id: "profile",
      label: "Profile",
      value: "View Profile",
      icon: User,
      href: "/profile",
    },
    {
      id: "email",
      label: "Contact",
      value: "Email",
      icon: Mail,
      href: "mailto:user@mail.com",
    },
  ],
};
