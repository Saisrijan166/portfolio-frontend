"use client";

import { motion } from "framer-motion";
import { useDesktopUIStore } from "@/store/useDesktopUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { usePortfolio } from "@/context/PortfolioContext";
import { getAboutDisplayName, getAboutDisplayRole } from "@/lib/portfolioIdentity";

export default function NameDesignationWidget() {
  const pcZoomed = useDesktopUIStore((s) => s.pcZoomed);
  const { wallpaper } = useSettingsStore();
  const { data, mode, loaded } = usePortfolio();
  const isLightWP = wallpaper.isLight ?? false;

  if (pcZoomed) {
    return null;
  }

  if (!loaded) {
    return null;
  }

  const name = getAboutDisplayName(data);
  const role = getAboutDisplayRole(data);

  if (!name && !role && mode !== "admin") {
    return null;
  }

  return (
    <motion.div
      className={`pointer-events-none relative select-none text-center ${isLightWP ? "text-[var(--os-text)]/80" : "text-white"}`}
      animate={{
        y: [-20, 1, -20],
        rotateX: [0.8, -0.8, 0.8],
        rotateY: [-0.6, 0.6, -0.6],
      }}
      transition={{
        duration: 10,
        ease: "easeInOut",
        repeat: Infinity,
      }}
    >
      <div className="absolute inset-0 bg-transparent opacity-30 blur-xl" />

      {(name || mode === "admin") && (
        <motion.div
          initial={{ opacity: 0, y: 10, rotateX: -15 }}
          animate={{ opacity: 1, y: 2, rotateX: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-bold tracking-tight text-base lg:text-3xl capitalize"
          style={{ transformStyle: "preserve-3d" }}
        >
          <motion.span
            animate={{ letterSpacing: ["0em", "0.03em", "0em"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            style={{
              display: "inline-block",
              transform: "translateZ(20px)",
              WebkitTextStroke: "0.5px black",
            }}
          >
            {name || "Add your name in about"}
          </motion.span>
        </motion.div>
      )}

      {(role || mode === "admin") && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 0.75, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-0 font-bold tracking-wide text-[clamp(0.9rem,1.1vw,0.9rem)] capitalize"
          style={{
            transform: "translateZ(10px)",
            WebkitTextStroke: "0.5px black",
          }}
        >
          {role || "Add your role in about"}
        </motion.div>
      )}
    </motion.div>
  );
}
