import { Github, Globe, Instagram, Linkedin, Mail, Twitter, Youtube, type LucideIcon } from "lucide-react";
import type { ContactLinkDto, ProfileDto } from "@/lib/portfolio.types";
import { OS_PROFILE_DEFAULTS } from "@/lib/osProfile.defaults";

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
  profile?: ProfileDto | null
) {
  return {
    ...OS_PROFILE_DEFAULTS,
    identity: {
      ...OS_PROFILE_DEFAULTS.identity,
      name: profile?.name || OS_PROFILE_DEFAULTS.identity.name,
      osName: profile?.osName || OS_PROFILE_DEFAULTS.identity.osName,
      accountType: profile?.accountType || OS_PROFILE_DEFAULTS.identity.accountType,
    },
    role: {
      ...OS_PROFILE_DEFAULTS.role,
      title: profile?.roleTitle || profile?.roleDescription || OS_PROFILE_DEFAULTS.role.title,
      description: profile?.roleDescription || OS_PROFILE_DEFAULTS.role.description,
      access: profile?.access || OS_PROFILE_DEFAULTS.role.access,
    },
    presence: {
      ...OS_PROFILE_DEFAULTS.presence,
      location: profile?.location || OS_PROFILE_DEFAULTS.presence.location,
      availability: profile?.availability || OS_PROFILE_DEFAULTS.presence.availability,
    },
    contacts: profile ? mapContacts(profile) : OS_PROFILE_DEFAULTS.contacts,
  };
}
