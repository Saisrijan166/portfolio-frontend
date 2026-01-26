// src/components/desktop/window/WindowLayer.tsx
"use client";

import { useWindowManager } from "@/lib/windowManager";
import WindowFrame from "./WindowFrame";

export default function WindowLayer() {
  const windows = useWindowManager((s) => s.windows);

  return (
    <>
      {Object.values(windows).map((win) => (
        <WindowFrame key={win.id} win={win} />
      ))}
    </>
  );
}
