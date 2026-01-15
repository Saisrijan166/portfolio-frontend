"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useDeviceType } from "@/hooks";
import { useWindowManager } from "@/lib/windowManager";
import { useState } from "react";
import MobileMenuPopup from "./popups/MobileMenuPopup";

export default function MobileDock() {
  const { isMobile } = useDeviceType();
  const openWindow = useWindowManager((s) => s.openWindow);
  const [menuOpen, setMenuOpen] = useState(false);

  if (!isMobile) return null;

  return (
    <div className="
      fixed bottom-0 left-0 right-0 
      z-50
      h-18 
      border-t-2 border-[var(--os-border)]
      bg-[var(--os-bg)]  
      flex items-center justify-around
      rounded-t-2xl
      px-4
    ">
      {/* LEFT BUTTON → OPEN POPUP */}
      <DockBtn
        title="Menu"
        icon="/icons/show_apps.png"
        width={64}
        height={52}
        iconSize={38}
        onClick={() => setMenuOpen(true)}
      />
      <MobileMenuPopup isOpen={menuOpen} onClose={() => setMenuOpen(false)} />


      {/* MIDDLE BUTTON → HOME */}
      <DockBtn
        title="Home"
        width={64}
        height={52}
        iconSize={52}
        icon="/dock_icons/home_icon.png"
        onClick={() =>
          openWindow({
            id: "win-home",
            title: "Home",
            x: 40,
            y: 80,
            width: 350,
            height: 500,
            zIndex: 0,
            isOpen: true
          })
        }
      />

      {/* RIGHT BUTTON → SETTINGS */}
      <DockBtn
        title="Settings"
        width={64}
        height={52}
        iconSize={48}
        icon="/dock_icons/settings_icon.png"
        onClick={() =>
          openWindow({
            id: "win-settings",
            title: "Settings",
            x: 40,
            y: 80,
            width: 350,
            height: 500,
            zIndex: 0,
            isOpen: true
          })
        }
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
}: {
  title: string;
  icon: string;
  onClick?: () => void;
  width?: number;
  height?: number;
  iconSize?: number;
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

