// src/hooks/useSystemControls.ts
"use client";

import { useEffect } from "react";
import { useDeviceType } from "@/hooks";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";

export const useSystemControls = () => {
  const store = useSystemControlsStore();
  const { isMobile } = useDeviceType();

  useEffect(() => {
    if (isMobile) return;

    const i = setInterval(() => {
      store.tickBattery();
    }, 10000);

    return () => clearInterval(i);
  }, [isMobile]);

  return store;
};
