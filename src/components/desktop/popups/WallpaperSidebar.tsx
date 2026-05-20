// src/components/desktop/popups/WallpaperSidebar.tsx

"use client";

import { motion, AnimatePresence } from "framer-motion";
import WallpaperPopup from "./WallpaperPopup";
import { useDeviceType } from "@/hooks";
import { M_DOCK_HEIGHT } from "@/lib/constants";
import { usePortfolio } from "@/context/PortfolioContext";
import { useWindowManager } from "@/lib/windowManager";
import { Sparkles, Image as ImageIcon } from "lucide-react";

export default function WallpaperSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { isMobile } = useDeviceType();
  const { mode } = usePortfolio();
  const openWindow = useWindowManager((s) => s.open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 50, opacity: 0 }}
          transition={{ type: "spring", damping: 30, stiffness: 250 }}
          className={`
            fixed bottom-0 right-0 z-[60]
            h-[51%] w-full lg:w-[35%]
            bg-[var(--os-bg)]
            border-l border-t border-[var(--os-border)]
            ${isMobile ? "" : "rounded-tl-xl"}
            backdrop-blur-xl
            shadow-2xl
            overflow-hidden
            flex flex-col
          `}
          style={{
            paddingBottom: isMobile ? M_DOCK_HEIGHT + 18 : undefined,
          }}
        >
          <div className="flex-1 min-h-0 relative overflow-hidden">
            <WallpaperPopup onClose={onClose} />
          </div>

          {/* Note & Action Footer */}
          {mode === "admin" && (
            <div className="p-2.5 border-t border-[var(--os-border)] bg-[var(--os-border)]/15 backdrop-blur-md flex flex-col gap-2 z-10 relative">
              <div className="flex items-start gap-2 text-[11.5px] text-[var(--os-text)] leading-normal">
                <div className="mt-0.5 text-yellow-500 shrink-0">
                  <Sparkles size={12} />
                </div>
                <span className="opacity-80">
                  <strong>Preview:</strong> You are currently just previewing wallpapers. To set and save your liked wallpaper permanently for your portfolio, use the <strong>Appearance app</strong>.
                </span>
              </div>
              <button
                onClick={() => {
                  openWindow("appearance");
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md text-[12.5px] font-medium text-[var(--os-bg)] bg-[var(--os-text)] hover:bg-[var(--os-text)]/80 active:scale-98 transition duration-150 cursor-pointer shadow-sm"
              >
                <ImageIcon size={12} />
                <span>Open Appearance App</span>
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
