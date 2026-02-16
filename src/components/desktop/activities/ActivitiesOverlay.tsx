// src/components/desktop/ActivitiesOverlay.tsx

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import AppGrid from "@/components/system/AppGrid";
import { useDeviceType } from "@/hooks/useDeviceType";
import { resolveWindowLayout } from "@/lib/WindowLayoutMetrics";
import { activitiesWindow } from "@/lib/allAppsWindows";
import { useWindowManager } from "@/lib/windowManager";
import { Trash2 } from "lucide-react";


export default function ActivitiesOverlay() {
  const open = useActivitiesStore((s) => s.open);
  const closeActivities = useActivitiesStore((s) => s.closeActivities);
  const { isMobile } = useDeviceType();
  const closeAll = useWindowManager((s) => s.closeAll);

  const { style } = resolveWindowLayout({
    win: activitiesWindow,
    isMobile,
    maximized: true
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed z-98 pointer-events-auto"
          style={style}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1 }}
        >
          {/* BACKDROP */}
          <motion.div
            className="absolute inset-0 bg-[var(--os-text)]/100 border-l border-t border-[var(--os-border)]"
            initial={{ opacity: 0, backdropFilter: "blur(16px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />

          {/* SURFACE (WINDOW-LIKE) */}
          <div
            className="
              relative
              w-full
              h-full
              flex
              flex-col
            "
          >

            {/* CLOSE ALL BUTTON */}
            <motion.button
              onClick={() => {
                closeAll();
                closeActivities();
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.15 }}
              data-tooltip= "ACTS_CLOSE_ALL_WINS"
              className="
                absolute
                top-4 lg:top-8
                right-3 lg:right-10
                z-50
                px-2 lg:px-3
                py-1
                rounded-xl
                flex
                items-center
                gap-2
                bg-[var(--os-bg)]/85
                text-[var(--os-text)] text-[15px]
                backdrop-blur-md
                border border-[var(--os-border)]
                shadow-lg
                hover:bg-[var(--os-bg)]/75
                transition-all
                cursor-pointer
              "
            >
              <Trash2 size={isMobile ? 14 : 18} />
            </motion.button>

            {/* CONTENT AREA */}
            <div className="flex-1 overflow-auto no-scrollbar pt-4 lg:pt-4">
              <AppGrid mode="active" />
            </div>

            {/* CLOSE STRIP */}
            <motion.div
              className="
                h-18 lg:h-24
                bg-gradient-to-t
                from-orange-500/50
                to-transparent
                text-[var(--os-bg)]/60
                flex
                items-center
                justify-center
                text-base lg:text-xl
                tracking-wide
                cursor-pointer
                select-none
                font-semi-bold
                tracking-widest
              "
              onClick={closeActivities}
              whileHover={{ opacity: 0.9 }}
            >
              Exit
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
