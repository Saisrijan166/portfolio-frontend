// src/components/desktop/popups/WallpaperSidebar.tsx

"use client";

import { motion, AnimatePresence } from "framer-motion";
import WallpaperPopup from "./WallpaperPopup";
import { useDeviceType } from "@/hooks";
import { M_DOCK_HEIGHT } from "@/lib/constants";

export default function WallpaperSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { isMobile } = useDeviceType();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 50, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 250 }}
          className={`
            fixed bottom-0 right-0 z-[60]
            h-[48%] w-full lg:w-[360px] lg:w-[35%]
            bg-[var(--os-bg)]
            border-l border-t border-[var(--os-border)]
            ${isMobile ? "" : "rounded-tl-xl"}
            backdrop-blur-xl
            shadow-2xl
            overflow-hidden
          `}
          style={{
            paddingBottom: isMobile ? M_DOCK_HEIGHT + 18 : undefined,
          }}
        >
          <WallpaperPopup onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
