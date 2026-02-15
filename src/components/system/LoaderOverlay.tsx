// src/components/system/LoaderOverlay.tsx

"use client";

import { AnimatePresence, motion } from "framer-motion";
import GlobalLoader from "./GlobalLoader";

type Props = {
  show: boolean;
  fullscreen?: boolean;
  blur?: boolean;
  label?: string;
  size?: "sm" | "md" | "lg" | "xl";
};

export default function LoaderOverlay({
  show,
  fullscreen = false,
  blur = true,
  label,
  size,
}: Props) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={`
            absolute inset-0
            flex items-center justify-center
            ${blur ? "backdrop-blur-sm bg-[var(--os-bg)]" : ""}
          `}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={fullscreen ? { position: "fixed" } : {}}
        >
          <GlobalLoader size={size} label={label} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
