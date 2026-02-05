// src/components/settings/sections/ProfileSettings.tsx

"use client";

import Image from "next/image";
import SettingRow from "../ui/SettingRow";
import { useProfileStore } from "@/store/useProfileStore";

export default function ProfileSettings() {
  const profile = useProfileStore((s) => s.profile);
  const { identity, role, presence, contacts } = profile;

  return (
    <div className="space-y-5 lg:space-y-7 max-w-2xl p-2 mx-1 lg:mx-8">
      {/* ACCOUNT HEADER */}
      <div className="flex items-center gap-4">
        <div className="relative w-18 h-18 rounded-full overflow-hidden border border-[var(--os-border)]">
          <Image
            src="/icons/profile_icon.png"
            alt="OS Account Avatar"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <div className="text-xl lg:text-2xl font-semibold">{identity.name}</div>
          <div className="text-[12px] lg:text-[13px] opacity-70">
            {identity.osName} · {identity.accountType}
          </div>
        </div>
      </div>

      {/* OS IDENTITY */}
      <div className="border border-[var(--os-border)] rounded-xl overflow-hidden">
        <SettingRow
          title="Account Type"
          description={role.title}
        />
        <SettingRow
          title="Role"
          description={role.description}
        />
        <SettingRow
          title="Control Level"
          description={role.access}
        />
      </div>

      {/* PRESENCE */}
      <div className="border border-[var(--os-border)] rounded-xl overflow-hidden">
        <SettingRow
          title="Based In"
          description={presence.location}
        />

        <SettingRow
          title="Availability"
          description={presence.availability}
        />
      </div>

      {/* LINKS */}
      <div className="border border-[var(--os-border)] rounded-xl overflow-hidden">
        {contacts.map((link) => {
          const Icon = link.icon;

          return (
            <SettingRow
              key={link.id}
              title={link.label}
              description={link.value}
              control={<Icon size={18} />}
              clickable
              onClick={() => window.open(link.href, "_blank")}
            />
          );
        })}
      </div>
    </div>
  );
}
