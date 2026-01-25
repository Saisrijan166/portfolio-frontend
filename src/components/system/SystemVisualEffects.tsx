// src/components/system/SystemVisualEffects.tsx
"use client";

import { useEffect } from "react";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";

export default function SystemVisualEffects() {
  const brightness = useSystemControlsStore(s => s.brightness);
  const nightLight = useSystemControlsStore(s => s.nightLight);

  useEffect(() => {
    document.documentElement.style.filter = `
      brightness(${brightness / 100})
      ${nightLight ? "sepia(0.25)" : ""}
    `;
  }, [brightness, nightLight]);

  return null;
}
