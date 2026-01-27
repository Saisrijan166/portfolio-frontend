// src/components/settings/SettingsShell.tsx

"use client";

import { useState, JSX } from "react";
import { ChevronLeft } from "lucide-react";
import { SETTINGS_SECTIONS } from "./settingsConfig";
import { useDeviceType } from "@/hooks/useDeviceType";

import ProfileSettings from "./sections/ProfileSettings";
import WindowSettings from "./sections/WindowSettings";
import AppearanceSettings from "./sections/AppearanceSettings";
import InputControlsSettings from "./sections/InputControlsSettings";
import NotificationSettings from "./sections/NotificationSettings";
// import SystemSettings from "./sections/SystemSettings";
import FeedbackSettings from "./sections/FeedbackSettings";

const SECTION_MAP: Record<string, JSX.Element> = {
  profile: <ProfileSettings />,
  window: <WindowSettings />,
  appearance: <AppearanceSettings />,
  input: <InputControlsSettings />,
  notifications: <NotificationSettings />,
  // system: <SystemSettings />,
  feedback: <FeedbackSettings />,
};

export default function SettingsShell() {
  const { isMobile } = useDeviceType();
  const [active, setActive] = useState("profile");
  const [mobileView, setMobileView] = useState<"list" | "content">("list");

  if (!isMobile) {

    return (
      <div className="w-full h-full flex bg-[var(--os-bg)] text-[var(--os-text)]">
        {/* SIDEBAR */}
        {!isMobile && (
          <aside className="w-64 p-4 border-r bg-[var(--os-hover)]/80 border-[var(--os-border)] overflow-auto">
            <ul className="space-y-4">
              {SETTINGS_SECTIONS.map((s) => (
                <li
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={`
                  px-3 py-2 rounded-lg cursor-pointer
                  ${active === s.id
                      ? "bg-[var(--os-text)]/15 "
                      : "hover:bg-[var(--os-hover)]/29 opacity-90"}
                `}
                >
                  {s.title}
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* CONTENT */}
        <main className="flex-1 p-6 overflow-auto">
          {SECTION_MAP[active] ?? <div>Select a setting</div>}
        </main>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col bg-[var(--os-bg)] text-[var(--os-text)]">
      {/* SETTINGS LIST */}
      {mobileView === "list" && (
        <div className="flex-1 overflow-auto">
          <ul className="p-4 space-y-2">
            {SETTINGS_SECTIONS.map((s) => (
              <li
                key={s.id}
                onClick={() => {
                  setActive(s.id);
                  setMobileView("content");
                }}
                className="
                  px-4 py-3 rounded-lg  border-[var(--os-border)]
                  cursor-pointer
                  hover:bg-[var(--os-hover)]/30
                  active:bg-[var(--os-hover)]/40
                "
              >
                {s.title}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* SECTION CONTENT */}
      {mobileView === "content" && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* HEADER */}
          <div className="flex items-center gap-2 px-2 py-2 border-[var(--os-border)]">
            <button
              onClick={() => setMobileView("list")}
              className="p-2 rounded-md hover:bg-[var(--os-hover)]"
            >
              <ChevronLeft size={26} />
            </button>
          </div>

          {/* CONTENT */}
          <div className="flex-1 overflow-auto px-5">
            {SECTION_MAP[active]}
          </div>
        </div>
      )}
    </div>
  );
}


