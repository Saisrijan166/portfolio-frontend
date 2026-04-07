// src/components/desktop/TopBar.tsx
"use client";

import { motion } from "framer-motion";
import { memo } from "react";
import { useDeviceType, useSystemControls } from "@/hooks";

import TopBarLeft from "./TopBarLeft";
import TopBarCenter from "./TopBarCenter";
import TopBarRight from "./TopBarRight";

const TopBar = () => {
  const { isMobile } = useDeviceType();
  useSystemControls();

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      data-spotlight-id="desktop-topbar"
      className={`
        w-full h-full bg-[var(--os-bg)] flex items-center text-[var(--os-text)]
        px-4
        ${isMobile ? "justify-between" : ""}
      `}
      style={{
        WebkitBackdropFilter: "blur(6px)",
        borderBottom: "0.5px solid var(--os-border)",
      }}
    >
      <TopBarLeft />
      <TopBarCenter />
      <TopBarRight />
    </motion.header>
  );
};

export default memo(TopBar);
