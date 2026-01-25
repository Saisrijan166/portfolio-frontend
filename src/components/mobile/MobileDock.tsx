"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useDeviceType } from "@/hooks";
import { useWindowManager } from "@/lib/windowManager";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import { useMemo, useState } from "react";
import MobileMenuPopup from "./popups/MobileMenuPopup";

export default function MobileDock() {
  const { isMobile } = useDeviceType();
  const open = useWindowManager((s) => s.open);
  const windows = useWindowManager((s) => s.windows);
  const minimizeAll = useWindowManager((s) => s.minimizeAll);
  const closeActivities = useActivitiesStore((s) => s.closeActivities);

  const [menuOpen, setMenuOpen] = useState(false);

  const focusedAppId = useMemo(() => {
    const visible = Object.values(windows).filter(w => !w.minimized);
    if (!visible.length) return "home";

    return visible.reduce((a, b) =>
      a.zIndex > b.zIndex ? a : b
    ).appId;
  }, [windows]);

  if (!isMobile) return null;

  return (
    <div
      className="
        fixed bottom-0 left-0 right-0 
        z-100
        h-18
        border-t-2 border-[var(--os-border)]
        bg-[var(--os-bg)]
        flex items-center justify-around
        rounded-t-2xl
        px-4
      "
    >
      {/* LEFT SHOW APPS / MENU */}
      <DockBtn
        title="Menu"
        icon="/icons/show_apps.png"
        width={64}
        height={52}
        iconSize={38}
        onClick={() => {
          setMenuOpen(true);
          closeActivities();
        }}
      />
      <MobileMenuPopup
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      {/* CENTER HOME (MINIMIZE ALL) */}
      <DockBtn
        title="Home"
        width={64}
        height={52}
        iconSize={52}
        icon="/dock_icons/home_icon.png"
        focused={focusedAppId === "home"}
        onClick={() => {
          minimizeAll();
          closeActivities();
        }}
      />

      {/* RIGHT SETTINGS */}
      <DockBtn
        title="Settings"
        width={64}
        height={52}
        iconSize={48}
        icon="/dock_icons/settings_icon.png"
        focused={focusedAppId === "settings"}
        onClick={() => {
          open("settings");
          closeActivities();
        }}
      />
    </div>
  );
}

function DockBtn({
  title,
  icon,
  onClick,
  width = 56,
  height = 48,
  iconSize = 50,
  focused,
}: {
  title: string;
  icon: string;
  onClick?: () => void;
  width?: number;
  height?: number;
  iconSize?: number;
  focused?: boolean;
}) {
  return (
    <motion.button
      title={title}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      style={{ width, height }}
      className="
        relative
        flex items-center justify-center
        rounded-lg
        hover:bg-[var(--os-hover)]
      "
    >
      {focused && (
        <span
          className="
            absolute inset-0
            rounded-2xl
            bg-[var(--os-text)]/60
            to-transparent
            opacity-40
            backdrop-blur-md
            pointer-events-none
          "
        />
      )}

      <Image
        src={icon}
        alt={title}
        width={iconSize}
        height={iconSize}
        className="object-contain"
      />
    </motion.button>
  );
}