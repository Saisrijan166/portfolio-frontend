// src/components/desktop/popups/WallpaperSidebar.tsx

"use client";

import { motion, AnimatePresence } from "framer-motion";
import WallpaperPopup from "./WallpaperPopup";

export default function WallpaperSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="
            fixed bottom-0 right-0 z-[60]
            h-1/2 w-[360px] lg:w-[420px]
            bg-[var(--os-bg)]
            border-l border-t border-[var(--os-border)]
            rounded-tl-2xl
            backdrop-blur-xl
            shadow-2xl
            overflow-hidden
          "
        >
          <WallpaperPopup onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
