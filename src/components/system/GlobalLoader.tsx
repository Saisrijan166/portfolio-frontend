// src/components/system/GlobalLoader.tsx

"use client";

import { motion } from "framer-motion";
import { memo } from "react";

type Props = {
  size?: "sm" | "md" | "lg" | "xl";
  label?: string;
  centered?: boolean;
};

const sizeMap = {
  sm: 18,
  md: 28,
  lg: 42,
  xl: 52,
};

function GlobalLoader({
  size = "lg",
  label,
  centered = true,
}: Props) {
  const dimension = sizeMap[size];

  return (
    <div
      className={`${
        centered ? "flex items-center justify-center" : ""
      } flex-col gap-3`}
    >
      <motion.div
        style={{
          width: dimension,
          height: dimension,
        }}
        className="rounded-full border-[3px] border-orange-500 border-t-[var(--os-bg)]"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
      />

      {label && (
        <p className="text-sm opacity-70">{label}</p>
      )}
    </div>
  );
}

export default memo(GlobalLoader);
