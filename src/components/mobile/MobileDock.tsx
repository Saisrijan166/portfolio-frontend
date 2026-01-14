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
      bg-[var(--os-dock-bg)]  
      flex items-center justify-around
      px-4
    ">
      {/* LEFT BUTTON → OPEN POPUP */}
      <DockBtn
        title="Menu"
        icon="/dock_icons/about.png"
        onClick={() => setMenuOpen(true)}
      />
      <MobileMenuPopup isOpen={menuOpen} onClose={() => setMenuOpen(false)} />


      {/* MIDDLE BUTTON → HOME */}
      <DockBtn
        title="Home"
        icon="/dock_icons/experience.png"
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
        icon="/dock_icons/projects.png"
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

function DockBtn({ title, icon, onClick }: { title: string; icon: string; onClick?: () => void }) {
  return (
    <motion.button
      title={title}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      className="w-12 h-12 relative flex items-center justify-center rounded-lg hover:bg-[var(--os-hover)]"
    >
      <Image src={icon} alt={title} width={50} height={50} className="object-contain" />
    </motion.button>
  );
}
