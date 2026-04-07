// src/components/settings/sections/InputControlsSettings.tsx

"use client";

import { useState, useEffect } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import SettingRow from "@/components/settings/ui/SettingRow";
import DeviceRestriction from "@/components/settings/ui/DeviceRestriction"
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import StandardSettingsSkeleton from "./StandardSettingsSkeleton";

export default function InputControlsSettings() {
  const shortcuts = useSettingsStore(s => s.keyboardShortcuts);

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
      ">
        {/* HEADER */}
        <header className="space-y-1">
          <DeviceRestriction hideOn={"mobile"}>
            <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">Keyboard Shortcuts</h2>
          </DeviceRestriction>
          <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
            Keyboard shortcuts for window management
          </p>
        </header>

        <div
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
          {shortcuts.map((s) => (
            <SettingRow
              key={s.action}
              title={s.title}
              description={s.description}
              control={
                <kbd className="px-3 py-1 text-xs text-[var(--os-text)]/70 rounded bg-[var(--os-hover)]/40 border border-[var(--os-border)]">
                  {s.combo.shift && "Shift + "}
                  {s.combo.key.toUpperCase()}
                </kbd>
              }
            />
          ))}
        </div>
      </div>
    </SkeletonWrapper>
  );
}
