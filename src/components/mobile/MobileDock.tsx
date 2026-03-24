// src/components/mobile/MobileDock.tsx

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useDeviceType } from "@/hooks";
import { useWindowManager } from "@/lib/windowManager";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import { useState } from "react";
import MobileMenuPopup from "./popups/MobileMenuPopup";
import { useSystemFocus } from "@/hooks/useSystemFocus";
import { CircleUserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { resolveAssetUrl } from "@/lib/publicUrls";

export default function MobileDock() {
  const { isMobile } = useDeviceType();
  const pathname = usePathname();
  const authUser = useAuthStore((state) => state.user);
  const minimizeAll = useWindowManager((s) => s.minimizeAll);
  const openWindow = useWindowManager((s) => s.open);
  const toggleActivities = useActivitiesStore(s => s.toggleActivities);
  const closeActivities = useActivitiesStore((s) => s.closeActivities);

  const [menuOpen, setMenuOpen] = useState(false);
  
  const systemFocus = useSystemFocus(menuOpen);
  const isAdminMobile = pathname.startsWith("/dashboard/") && !!authUser;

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

      {/* LEFT RECENTS */}
      <DockBtn
        title="Activities"
        icon={resolveAssetUrl("/icons/show_apps.png")}
        width={64}
        height={52}
        iconSize={38}
        focused={systemFocus === "activities"}
        onClick={() => {
          toggleActivities();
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
        icon={resolveAssetUrl("/dock_icons/home_icon.png")}
        focused={systemFocus === "home"}
        onClick={() => {
          minimizeAll();
          closeActivities();
        }}

      />

      {/* RIGHT Menu */}
      <DockBtn
        title="Menu"
        icon={resolveAssetUrl("/icons/show_apps.png")}
        width={64}
        height={52}
        iconSize={38}
        focused={systemFocus === "menu"}
        onClick={() => {
          setMenuOpen(true);
          closeActivities();
        }}
      />
      <MobileMenuPopup
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      {isAdminMobile && (
        <DockBtn
          title="Account"
          width={64}
          height={52}
          focused={systemFocus === "account"}
          onClick={() => {
            openWindow("account");
            closeActivities();
          }}
          iconNode={<CircleUserRound size={34} className="text-[var(--os-text)]" strokeWidth={1.8} />}
        />
      )}
    </div>
  );
}

function DockBtn({
  title,
  icon,
  iconNode,
  onClick,
  width = 56,
  height = 48,
  iconSize = 50,
  focused,
}: {
  title: string;
  icon?: string;
  iconNode?: React.ReactNode;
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
        rounded-2xl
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

      {icon ? (
        <Image
          src={icon}
          alt={title}
          width={iconSize}
          height={iconSize}
          className="object-contain"
        />
      ) : (
        iconNode
      )}
    </motion.button>
  );
}
