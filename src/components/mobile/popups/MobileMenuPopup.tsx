"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useWindowManager } from "@/lib/windowManager";
import { useAppRegistry } from "@/context/AppRegistryContext";
import React from "react";
import { dockShowApps } from "@/data/dock";

export default function MobileMenuPopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const openWindow = useWindowManager((s) => s.open);
  const { registry } = useAppRegistry();

  const dockApps = React.useMemo(() => {
    const apps = Object.values(registry)
      .filter((app) => app.showInDock && app.id !== "home")
      .map((app) => ({
        id: app.id,
        title: app.title,
        icon: app.icon,
      }));
    return [...apps, dockShowApps];
  }, [registry]);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="menu-popup"
          className="fixed inset-0 z-[999] pointer-events-auto text-[var(--os-text)] bg-[var(--os-bg)]/20  flex items-end justify-center "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Card */}
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 90 }}
            animate={{ y: 15 }}
            exit={{ y: 25 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="w-full rounded-t-2xl bg-[var(--os-bg)] backdrop-blur-2xl p-6 pb-12 border-t border-[var(--os-border)]"
          >
            {/* Grid */}
            <div className="grid grid-cols-4 gap-5 py-3">
              {dockApps.map((it) => (
                <motion.button
                  key={it.id}
                  className="flex flex-col items-center gap-2"
                  whileTap={{ scale: 0.7 }}
                  onClick={() => {
                    onClose();
                    openWindow(it.id);
                  }}
                >
                  <div className="w-13 h-13 relative">
                    <Image src={it.icon} alt={it.title} width={55} height={55} className="object-contain" />
                  </div>
                  <span className="text-xs text-center">{it.title}</span>
                </motion.button>
              ))}
            </div>

            {/* Close Button */}
            <motion.button
              onClick={onClose}
              whileTap={{ scale: 0.7 }}
              className="mt-6 mx-auto block text-red-500 text-base"
            >
              Close
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
