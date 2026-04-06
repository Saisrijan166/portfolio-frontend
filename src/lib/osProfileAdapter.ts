import { Github, Globe, Instagram, Linkedin, Mail, Twitter, Youtube, type LucideIcon } from "lucide-react";
import type { ContactLinkDto, ProfileDto } from "@/lib/portfolio.types";
import { getOsProfileDefaults } from "@/lib/osProfile.defaults";

const ICON_MAP: Record<string, LucideIcon> = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  youtube: Youtube,
  twitter: Twitter,
  mail: Mail,
  email: Mail,
  website: Globe,
};

function iconForLabel(label: string): LucideIcon {
  return ICON_MAP[label.trim().toLowerCase()] ?? Globe;
}

function mapContacts(profile?: ProfileDto | null) {
  const links = [
    ...(profile?.professionalLinks ?? []),
    ...(profile?.socialLinks ?? []),
  ];

  if (profile?.primaryEmail) {
    links.unshift({
      label: "Contact",
      url: `mailto:${profile.primaryEmail}`,
    });
  }

  return links.map((link: ContactLinkDto, index: number) => ({
    id: `${link.label}-${index}`,
    label: link.label,
    value: link.url.replace(/^mailto:/, ""),
    icon: iconForLabel(link.label),
    href: link.url,
  }));
}

export function buildOsProfile(
  profile?: ProfileDto | null,
  username?: string | null
) {
  const defaults = getOsProfileDefaults(username);

  return {
    ...defaults,
    identity: {
      ...defaults.identity,
      name: profile?.name || defaults.identity.name,
      osName: profile?.osName || defaults.identity.osName,
      accountType: profile?.accountType || defaults.identity.accountType,
    },
    role: {
      ...defaults.role,
      title: profile?.roleTitle || profile?.roleDescription || defaults.role.title,
      description: profile?.roleDescription || defaults.role.description,
      access: profile?.access || defaults.role.access,
    },
    presence: {
      ...defaults.presence,
      location: profile?.location || defaults.presence.location,
      availability: profile?.availability || defaults.presence.availability,
    },
    contacts: profile ? mapContacts(profile) : defaults.contacts,
  };
}
