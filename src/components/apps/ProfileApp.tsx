// src/components/apps/ProfileApp.tsx
"use client";

import { useEffect } from "react";
import ProfileSettings from "@/components/settings/sections/ProfileSettings";
import { usePortfolio } from "@/context/PortfolioContext";
import { useProfileStore } from "@/store/useProfileStore";
import { OS_PROFILE_DEFAULTS } from "@/lib/osProfile.defaults";
import { Github, Mail } from "lucide-react";

export default function ProfileApp() {
  const { data, loading, error } = usePortfolio();
  const hydrateFromAPI = useProfileStore((s) => s.hydrateFromAPI);

  useEffect(() => {
    if (data?.profile) {
      const p = data.profile;
      const c = data.contact;

      const contactsList = c ? [
        ...(c.primaryEmail ? [{ id: "email", label: "Email", value: c.primaryEmail, icon: Mail, href: `mailto:${c.primaryEmail}` }] : []),
        ...((c as any).socialLinks || []).map((l: any, i: number) => ({ id: `social-${i}`, label: l.label, value: l.label, icon: Github, href: l.url })),
      ] : [];

      hydrateFromAPI({
        identity: {
          name: p.name || "",
          osName: p.osName || "",
          accountType: p.accountType || "",
          avatar: p.image || "/icons/profile_icon.png"
        },
        role: {
          title: p.roleTitle || "",
          description: p.roleDescription || "",
          access: p.access || ""
        },
        presence: {
          location: p.location || "",
          availability: p.availability || ""
        },
        contacts: contactsList.length > 0 ? contactsList : OS_PROFILE_DEFAULTS.contacts
      });
    }
  }, [data, hydrateFromAPI]);

  if (loading) return <div className="flex h-full items-center justify-center p-8 text-white/50">Loading profile...</div>;
  if (error || !data?.profile) return <div className="flex h-full items-center justify-center p-8 text-red-500">Error loading profile data</div>;

  return (
    <div
      className="p-4 lg:p-8 overflow-auto opacity-100"
    >
      <ProfileSettings />
    </div>
  );
}
