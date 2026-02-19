// src/system/TipActivityListener.tsx

"use client";

import { useEffect, useRef } from "react";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { useTipActivityStore } from "@/store/useTipActivityStore";

export default function TipActivityListener() {
  const current = useGlobalNotifyStore((s) => s.current);
  const addTip = useTipActivityStore((s) => s.addTip);

  const lastLoggedId = useRef<string | null>(null);

  useEffect(() => {
    if (!current) return;

    if (current.type !== "tip") return;

    if (!current.id) return;

    if (lastLoggedId.current === current.id) return;

    lastLoggedId.current = current.id;

    addTip({
      id: current.id,
      message: current.message,
      timestamp: Date.now(),
    });

  }, [current, addTip]);

  return null;
}
