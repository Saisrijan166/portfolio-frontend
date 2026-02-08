// src/hooks/useWindowSnapshot.ts

import { useEffect, useRef } from "react";

export function useWindowSnapshot(windowId: string) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const source = document.getElementById(`window-preview-${windowId}`);
    if (!source || !ref.current) return;

    ref.current.innerHTML = "";

    const clone = source.cloneNode(true) as HTMLElement;

    clone.removeAttribute("id");

    ref.current.appendChild(clone);
  }, [windowId]);

  return ref;
}
