"use client";

import SettingRow from "@/components/settings/ui/SettingRow";
import { useSettingsStore } from "@/store/useSettingsStore";

const ACTION_LABELS: Record<string, string> = {
  "window.minimize": "Minimize Window",
  "window.maximize": "Maximize Window",
  "window.restore": "Restore Window",
  "window.close": "Close Window",
};

export default function InputControlsSettings() {
  const shortcuts = useSettingsStore(s => s.shortcuts);

  return (
    <section className="space-y-4">
      <header className="px-2">
        <h3 className="text-[14px] font-semibold uppercase tracking-wide opacity-80">
          Keyboard Shortcuts
        </h3>
        <p className="text-xs text-[var(--os-text)]/60 mt-1">
          Configure system keyboard shortcuts
        </p>
      </header>

      <div className="rounded-2xl border border-[var(--os-border)] overflow-hidden divide-y">
        {shortcuts.map(sc => (
          <SettingRow
            key={sc.action}
            title={ACTION_LABELS[sc.action]}
            description="Press keys to change shortcut"
            control={
              <div className="text-xs px-2 py-1 rounded-md border border-[var(--os-border)]">
                {formatCombo(sc.combo)}
              </div>
            }
            clickable
          />
        ))}
      </div>
    </section>
  );
}

function formatCombo(combo: any) {
  return [
    combo.meta && "Meta",
    combo.ctrl && "Ctrl",
    combo.shift && "Shift",
    combo.alt && "Alt",
    combo.key.toUpperCase(),
  ]
    .filter(Boolean)
    .join(" + ");
}
