// src/components/settings/sections/ProfileSettings.tsx

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SettingRow from "../ui/SettingRow";
import { useProfileStore } from "@/store/useProfileStore";
import { buildOsProfile } from "@/lib/osProfileAdapter";
import { getApiErrorMessage, publicProfileApi } from "@/lib/api";
import { getUsername } from "@/lib/username";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";

export default function ProfileSettings() {
  const profile = useProfileStore((state) => state.profile);
  const hydrateFromAPI = useProfileStore((state) => state.hydrateFromAPI);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef<string | null>(null);
  const { identity, role, presence, contacts } = profile;

  useEffect(() => {
    let active = true;
    const username = getUsername();

    if (fetchedRef.current === username) {
      setLoading(false);
      return;
    }

    async function loadProfile() {
      const startTime = Date.now();
      try {
        setLoading(true);
        setError(null);

        const data = await publicProfileApi.getProfile(username);
        if (!active) {
          return;
        }

        if (!data) {
          fetchedRef.current = username;
          setError("Profile not found");
          return;
        }

        hydrateFromAPI(buildOsProfile(data, username));
        fetchedRef.current = username;
      } catch (err: unknown) {
        if (!active) {
          return;
        }
        setError(getApiErrorMessage(err, "Failed to load profile"));
      } finally {
        if (active) {
          const elapsedTime = Date.now() - startTime;
          const remainingTime = Math.max(0, 1500 - elapsedTime);
          setTimeout(() => {
            if (active) setLoading(false);
          }, remainingTime);
        }
      }
    }

    void loadProfile();

    return () => {
      active = false;
    };
  }, [hydrateFromAPI]);

  function formatNameInfo(name: string | null | undefined) {
    if (!name) return { capitalized: "", initials: "" };

    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return { capitalized: "", initials: "" };

    const capitalized = words
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ");

    let initials = "";
    if (words.length === 1) {
      initials = words[0].charAt(0).toUpperCase();
    } else {
      initials = (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
    }

    return { capitalized, initials };
  }

  const { capitalized, initials } = formatNameInfo(identity.name);

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<ProfileSettingsSkeleton />}>
      <div className="space-y-5 lg:space-y-7 max-w-2xl p-2 mx-1 lg:mx-8">
        {/* ACCOUNT HEADER */}
        <div className="flex items-center gap-4">
          <div className="relative w-18 h-18 rounded-full overflow-hidden border border-[var(--os-border)] bg-orange-500/10 flex items-center justify-center text-2xl font-bold text-orange-500">
            {initials || "?"}
          </div>

          <div>
            <div className="text-xl lg:text-2xl font-semibold">{capitalized || identity.name}</div>
            <div className="text-[12px] lg:text-[13px] opacity-70">
              {identity.osName} · {identity.accountType}
            </div>
          </div>
        </div>

        {/* OS IDENTITY */}
        <div className="border border-[var(--os-border)] rounded-xl overflow-hidden">
          <SettingRow
            title="Account Type"
            description={<span className="capitalize">{role.title}</span>}
          />
          <SettingRow
            title="Role"
            description={<span className="capitalize">{role.description}</span>}
          />
          <SettingRow
            title="Control Level"
            description={<span className="capitalize">{role.access}</span>}
          />
        </div>

        {/* PRESENCE */}
        <div className="border border-[var(--os-border)] rounded-xl overflow-hidden">
          <SettingRow
            title="Based In"
            description={<span className="capitalize">{presence.location}</span>}
          />

          <SettingRow
            title="Availability"
            description={<span className="capitalize">{presence.availability}</span>}
          />
        </div>

        {/* LINKS */}
        <div className="border border-[var(--os-border)] rounded-xl overflow-hidden">
          {contacts.map((link: any) => {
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
    </SkeletonWrapper>
  );
}

// ─── Profile Settings Skeleton ────────────────────────────────────────────────
function ProfileSettingsSkeleton() {
  return (
    <div className="space-y-5 lg:space-y-7 max-w-2xl p-2 mx-1 lg:mx-8 pointer-events-none select-none">
      <div className="flex items-center gap-4">
        <Skeleton className="w-18 h-18 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      <div className="border border-[var(--os-border)] rounded-xl overflow-hidden divide-y divide-[var(--os-border)]">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-4 flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
        ))}
      </div>

      <div className="border border-[var(--os-border)] rounded-xl overflow-hidden divide-y divide-[var(--os-border)]">
        {[1, 2].map((i) => (
          <div key={i} className="p-4 flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
