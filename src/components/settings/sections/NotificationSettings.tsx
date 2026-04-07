// src/components/settings/sections/NotificationSettings.tsx

"use client";

import { useState, useEffect } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { ChevronRight } from "lucide-react";
import SettingRow from "@/components/settings/ui/SettingRow";
import Toggle from "@/components/settings/ui/Toggle";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import StandardSettingsSkeleton from "./StandardSettingsSkeleton";

export default function NotificationSettings() {
  const {
    notificationsEnabled,
    toggleNotifications,
    doNotDisturb,
    toggleDoNotDisturb,
    systemActivityNotifier,
    toggleSystemActivityNotifier,
    tipsEnabled,
    toggleTipsEnabled,
  } = useSettingsStore();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<StandardSettingsSkeleton />}>
      <div
        className="
          max-w-3xl
          mx-auto
          space-y-8
          mt-4
        "
      >
        {/* HEADER */}
        <header className="space-y-1">
          <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">
            Notifications
          </h2>
          <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
            Manage how and when notifications appear
          </p>
        </header>

        {/* SETTINGS GROUP */}
        <section
          className="
          rounded-xl
          border
          border-[var(--os-border)]
          bg-[var(--os-bg)]/60
          backdrop-blur-md
          divide-y
          divide-[var(--os-border)]
        "
        >
          {/* MASTER TOGGLE */}
          <SettingRow
            title="Enable Notifications"
            description="Allow system to show notifications"
            control={
              <Toggle
                checked={notificationsEnabled}
                onChange={toggleNotifications}
              />
            }
          />

          <SettingRow
            title="System Activity Notifier"
            description="Show system activity and interaction messages"
            control={
              <Toggle
                checked={systemActivityNotifier}
                onChange={toggleSystemActivityNotifier}
              />
            }
          />

          <SettingRow
            title="Smart Tips"
            description="Show helpful hints and suggestions while using the system"
            control={
              <Toggle
                checked={tipsEnabled}
                onChange={toggleTipsEnabled}
              />
            }
          />

          {/* DO NOT DISTURB */}
          <SettingRow
            title="Do Not Disturb"
            description="Temporarily silence all notifications"
            control={
              <Toggle checked={doNotDisturb} onChange={toggleDoNotDisturb} />
            }
          />

          {/* BANNERS */}
          {/* <SettingRow
          title="Notification Banners"
          description="Display pop-up banners for new notifications"
          control={
            <Toggle
              checked={false}
              onChange={() => { }}
            />
          }
          disabled
        /> */}

          {/* LOCK SCREEN */}
          <SettingRow
            title="Lock Screen Notifications"
            description="Show notifications on the lock screen"
            control={<ChevronRight size={24} />}
            clickable
            disabled
          />

          {/* SOUNDS */}
          <SettingRow
            title="Notification Sounds"
            description="Play a sound when a notification is received"
            control={
              <Toggle
                checked={false}
                onChange={() => { }}
              />
            }
            disabled
          />
        </section>
      </div>
    </SkeletonWrapper>
  );
}
