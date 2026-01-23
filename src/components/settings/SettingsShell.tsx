// src/components/settings/SettingsShell.tsx
"use client";

import { useWindowLayoutMetrics } from "@/hooks/useWindowLayoutMetrics";

export default function SettingsShell() {
  const layout = useWindowLayoutMetrics("settings");

  if (!layout) return null;

  const { metrics } = layout;

  return (
    <div
      className="fixed bg-[var(--os-bg)] text-[var(--os-text)] border-[var(--os-border)]"
      style={{
      }}
    >
      <div className="flex h-full ">
        <aside className="w-64   p-3">
          
        </aside>

        <main className="flex-1 p-6 border-l border-[var(--os-border)] overflow-auto">
          Select a setting
        </main>
      </div>
    </div>
  );
}
